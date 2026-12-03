"""Render DSA practice diagrams using the website's Mermaid and headless Chrome."""

from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import threading

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DSA = ROOT / 'Revision Library' / 'Data Structures and Algorithm'
MERMAID = ROOT / 'website/node_modules/mermaid/dist/mermaid.min.js'


def diagrams():
    paths = sorted((DSA / '03 Problem Solving').glob('*.md')) + [DSA / 'Overall Roadmap.md']
    for path in paths:
        contents = path.read_text(encoding='utf-8-sig')
        fences = re.finditer(r'^(?:> )?(~~~|\x60{3})mermaid[ \t]*\n(.*?)^(?:> )?\1[ \t]*$',
                            contents, re.M | re.S)
        for match in fences:
            source = re.sub(r'^> ?', '', match[2], flags=re.M)
            yield f'{path.name}:{contents.count(chr(10), 0, match.start()) + 1}', source


class ResultParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_result = False
        self.result = ''

    def handle_starttag(self, tag, attrs):
        if tag == 'pre' and dict(attrs).get('id') == 'result':
            self.in_result = True

    def handle_endtag(self, tag):
        if tag == 'pre':
            self.in_result = False

    def handle_data(self, data):
        if self.in_result:
            self.result += data


def test_page(items, script, publish):
    serialized = json.dumps(items).replace('<', '\\u003c')
    return f'''<!doctype html><meta charset="utf-8">
<script src="{script}"></script>
<main id="diagrams"></main><pre id="result"></pre>
<script>
mermaid.initialize({{startOnLoad: false, securityLevel: 'strict'}});
const diagrams = {serialized};
(async () => {{
    const results = [];
    for (let i = 0; i < diagrams.length; i++) {{
        const [name, source] = diagrams[i];
        try {{
            await mermaid.parse(source);
            const {{svg}} = await mermaid.render('diagram-' + i, source);
            const host = document.createElement('div');
            host.innerHTML = svg;
            document.getElementById('diagrams').appendChild(host);
            const view = host.querySelector('svg');
            const bounds = view.viewBox.baseVal;
            const nodes = view.getBBox();
            if (!view.textContent.trim() || bounds.width <= 0 || bounds.height <= 0
                || nodes.width <= 0 || nodes.height <= 0) {{
                throw new Error('nonempty SVG bounds and text required');
            }}
            results.push([name, Math.round(bounds.width), Math.round(bounds.height), null]);
        }} catch (e) {{
            results.push([name, 0, 0, String(e)]);
        }}
    }}
    document.getElementById('result').textContent = JSON.stringify(results);
    {publish}
}})();
</script>'''


def render_firefox(browser, items):
    finished = threading.Event()
    result = []
    page = test_page(items, '/mermaid.js', 'await fetch("/results", {method: "POST", body: JSON.stringify(results)});')

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def do_GET(self):
            if self.path == '/':
                data, mime = page.encode('utf-8'), 'text/html; charset=utf-8'
            elif self.path == '/mermaid.js':
                data, mime = MERMAID.read_bytes(), 'text/javascript'
            else:
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header('Content-Type', mime)
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_POST(self):
            if self.path != '/results':
                self.send_error(404)
                return
            result.extend(json.loads(self.rfile.read(int(self.headers['Content-Length']))))
            self.send_response(204)
            self.end_headers()
            finished.set()

    with (tempfile.TemporaryDirectory(prefix='dsa-mermaid-') as temp,
          HTTPServer(('127.0.0.1', 0), Handler) as server):
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        with open(Path(temp) / 'firefox.log', 'w+b') as log:
            process = subprocess.Popen([browser, '--headless', '--no-remote', '-profile', temp, url],
                                       stdout=log, stderr=log)
            try:
                for _ in range(45):
                    if finished.wait(1):
                        return result
                    if process.poll() is not None:
                        break
                log.seek(0)
                raise RuntimeError('Firefox did not complete the render check. '
                                   + log.read().decode('utf-8', 'replace')[-900:])
            finally:
                if process.poll() is None:
                    process.terminate()
                    process.wait(timeout=5)
                server.shutdown()


def render(browser, items):
    if Path(browser).stem.lower() == 'firefox':
        return render_firefox(browser, items)
    with tempfile.TemporaryDirectory(prefix='dsa-mermaid-') as temp:
        parent = Path(temp)
        doc = parent / 'check.html'
        doc.write_text(test_page(items, MERMAID.as_uri(), ''), encoding='utf-8')
        command = [browser, '--headless', '--disable-gpu', '--in-process-gpu',
                   '--disable-software-rasterizer', '--disable-background-networking',
                   '--disable-sync', '--no-first-run', '--no-default-browser-check',
                   f'--user-data-dir={parent / "profile"}', '--virtual-time-budget=40000',
                   '--dump-dom', doc.as_uri()]
        completed = subprocess.run(command, capture_output=True, encoding='utf-8',
                                   errors='replace', timeout=100)
        if completed.returncode:
            raise RuntimeError(f'Browser exited {completed.returncode}. {completed.stderr[-1300:]}')
        parser = ResultParser()
        parser.feed(completed.stdout)
        if not parser.result:
            raise RuntimeError('Browser did not return render results. ' + completed.stderr[-800:])
        return json.loads(parser.result)


if __name__ == '__main__':
    items = list(diagrams())
    results = render(sys.argv[1], items)
    assert len(results) == len(items), (len(results), len(items))
    for name, width, height, failure in results:
        print(f'{name}: {failure or f"SVG {width} × {height}"}')
    failures = sum(failure is not None for _, _, _, failure in results)
    print(f'{len(results) - failures}/{len(results)} diagrams rendered')
    raise SystemExit(bool(failures))
