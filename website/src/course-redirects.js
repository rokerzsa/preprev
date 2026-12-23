// Write after search indexing so only the canonical notes appear in results.
const fs = require('node:fs');
const path = require('node:path');
const routes = require('./course-redirects.json');

function writeRedirects(root) {
  for (const [before, after] of Object.entries(routes)) {
    const file = path.join(root, before + '.html');
    const destination = path.join(root, after + '.html');
    if (!fs.existsSync(destination)) throw new Error('Missing lesson: ' + after);
    const url = path.relative(path.dirname(file), destination.slice(0, -5))
      .split(path.sep).map(encodeURIComponent).join('/');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="robots" content="noindex"><title>Lesson moved</title>
<a href="${url}">Continue to the lesson</a>
<script>
const hash = location.hash.replace(/^#step-(\\d{2})--/, (_, n) =>
  '#step-' + String(Number(n) + (Number(n) <= 4 ? 3 : -4)).padStart(2, '0') + '--');
location.replace(document.querySelector('a').href + location.search + hash);
</script></html>`;
    if (fs.existsSync(file) && !fs.readFileSync(file, 'utf8').includes('<title>Lesson moved</title>')) {
      throw new Error('Redirect would overwrite a page: ' + before);
    }
    fs.writeFileSync(file, html);
  }
}

if (require.main === module) writeRedirects(path.resolve(__dirname, '../build/docs'));
module.exports = { writeRedirects };
