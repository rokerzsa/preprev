// Optional headless check of the generated article HTML and styles. No web server required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname, '../build');
const course = path.join(root, 'docs/AI Engineering');
const styles = path.join(root, 'assets/css');
const css = fs.readdirSync(styles).filter(file => file.endsWith('.css'))
  .map(file => fs.readFileSync(path.join(styles, file), 'utf8')).join('\n');
const docs = fs.readdirSync(course, {recursive: true}).filter(file => file.endsWith('.html')).map(file => {
  const source = fs.readFileSync(path.join(course, file), 'utf8');
  const article = source.match(/<article\b[\s\S]*?<\/article>/)[0].replace(/<script\b[\s\S]*?<\/script>/gi, '');
  return {file, article};
});

// Executed inside a clean Chrome process with each viewport in its own iframe.
function verify({docs, css}) {
  const results = [];
  for (const width of [320, 1280]) {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 800;
    document.body.append(frame);
    const doc = frame.contentDocument;
    doc.documentElement.dataset.theme = 'light';
    const meta = doc.createElement('meta');
    meta.httpEquiv = 'Content-Security-Policy';
    meta.content = "default-src 'none'; style-src 'unsafe-inline'";
    doc.head.append(meta);
    const style = doc.createElement('style');
    style.textContent = css;
    doc.head.append(style);
    const main = doc.createElement('main');
    main.style.padding = '0 16px';
    doc.body.append(main);
    const report = {width, pages: docs.length, answers: 0, tables: 0, code: 0, errors: []};
    for (const {file, article} of docs) {
      main.innerHTML = article;
      for (const panel of main.querySelectorAll('details')) {
        if (panel.open) report.errors.push(file + ' open initially');
        panel.querySelector('summary')?.click();
        if (!panel.open || !panel.querySelector('.obsidian-callout-body')?.offsetHeight) {
          report.errors.push(file + ' missing answer');
        }
        report.answers++;
      }
      report.code += main.querySelectorAll('pre').length;
      for (const table of main.querySelectorAll('table')) {
        if (!table.offsetHeight || !table.textContent.trim()) report.errors.push(file + ' empty table');
        report.tables++;
      }
      if (doc.documentElement.scrollWidth > frame.clientWidth + 1) {
        report.errors.push(file + ' overflow ' + doc.documentElement.scrollWidth);
      }
    }
    results.push(report);
  }
  document.title = JSON.stringify(results);
}

const chrome = process.argv[2] || (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-engineering-site-'));
try {
  const fixture = path.join(dir, 'test.html');
  const data = JSON.stringify({css, docs}).replace(/</g, '\\u003c');
  fs.writeFileSync(fixture, '<!doctype html><title>Pending</title><body><script>(' +
    verify.toString() + ')(' + data + ')</script>');
  const output = execFileSync(chrome, ['--headless', '--disable-gpu', '--no-first-run',
    '--no-default-browser-check', '--disable-background-networking', '--disable-component-update',
    '--user-data-dir=' + path.join(dir, 'profile'), '--dump-dom', pathToFileURL(fixture).href],
  {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 90000, stdio: ['ignore', 'pipe', 'pipe']});
  const reports = JSON.parse(output.match(/<title>([^<]+)<\/title>/)[1]);
  console.log(reports);
  for (const report of reports) {
    assert.ok(report.pages && report.answers && report.tables);
    assert.equal(report.code, 0);
    assert.deepEqual(report.errors, []);
  }
} finally {
  fs.rmSync(dir, {recursive: true, force: true, maxRetries: 5});
}
