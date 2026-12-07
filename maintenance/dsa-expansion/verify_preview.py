"""Inspect representative pages from the production build in a local browser."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import threading
from urllib.parse import quote, unquote, urlsplit

BUILD = Path(__file__).resolve().parents[2] / 'website/build'
COURSE = '/preprev/docs/Data Structures and Algorithm/03 Problem Solving/'

INSPECT = '''<script>
window.addEventListener('load', () => {
    const article = document.querySelector('article');
    if (!article) return;
    function sidebarChildren(label) {
        const link = [...document.querySelectorAll('a.menu__link')]
            .find(item => item.textContent.trim() === label);
        const list = link?.closest('li')?.querySelector(':scope > ul');
        return [...(list?.children ?? [])].map(item =>
            item.querySelector(':scope > a.menu__link, :scope > div > a.menu__link')?.textContent.trim());
    }
    const folds = [...article.querySelectorAll('details.obsidian-callout')];
    const defaultClosed = folds.filter(item => !item.open).length;
    let coldPrompts = 0;
    const cold = article.querySelector('#cold-attempt-directory');
    if (cold) {
        let next = cold.nextElementSibling;
        while (next && next.tagName !== 'H2') {
            coldPrompts += next.querySelectorAll('li a').length;
            next = next.nextElementSibling;
        }
    }
    const diagramTitle = new URLSearchParams(location.search).get('diagram');
    const guide = diagramTitle && folds.find(item => item.querySelector('summary')?.textContent.includes(diagramTitle));
    function readPreview(attempts = 0) {
        if (guide && !guide.open) {
            guide.scrollIntoView({block: 'center'});
            guide.querySelector('summary').click();
        }
        const mermaid = diagramTitle ? guide?.querySelector('svg[viewBox]')
            : article.querySelector('.docusaurus-mermaid-container svg, svg[id^="mermaid"]');
        const bounds = mermaid?.viewBox.baseVal;
        const renderedDiagram = Boolean(bounds?.width > 0 && bounds?.height > 0 && mermaid.textContent.trim());
        if (diagramTitle && (!renderedDiagram || !guide?.open) && attempts < 20) {
            setTimeout(() => readPreview(attempts + 1), 150);
            return;
        }
        const result = document.createElement('pre');
        result.id = 'dsa-preview-result';
        result.textContent = JSON.stringify({
            heading: article.querySelector('h1')?.textContent,
            title: document.title,
            defaultClosed,
            tables: article.querySelectorAll('table').length,
            java: article.querySelectorAll('pre.language-java').length,
            diagram: renderedDiagram,
            guideOpen: guide?.open,
            svgInGuide: guide?.querySelectorAll('svg').length,
            coldPrompts,
            sidebar: Boolean(document.querySelector('a.menu__link')),
            problemGroups: sidebarChildren('03 Problem Solving').map(label => label?.slice(0, 2)),
            pairProblems: sidebarChildren('05 · Pairs and triplets'),
            greedyProblems: sidebarChildren('28 · Greedy reachability'),
            matrixProblems: sidebarChildren('29 · Matrix traversal and mutation')
        });
        document.body.appendChild(result);
    }
    setTimeout(readPreview, 500);
});
</script>'''


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def translate_path(self, url):
        route = urlsplit(url).path.removeprefix('/preprev')
        path = Path(super().translate_path(route))
        if not path.exists():
            page = Path(str(path) + '.html')
            if page.is_file():
                path = page
        return str(path)

    def do_GET(self):
        if 'inspect' not in urlsplit(self.path).query:
            return super().do_GET()
        path = Path(self.translate_path(self.path))
        if not path.is_file() or path.suffix != '.html':
            self.send_error(404)
            return
        page = path.read_text(encoding='utf-8').replace('</body>', INSPECT + '</body>')
        data = page.encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def browser_state(browser, url):
    with tempfile.TemporaryDirectory(prefix='dsa-preview-') as temp:
        args = [browser, '--headless', '--disable-gpu', '--disable-background-networking',
                '--no-first-run', f'--user-data-dir={temp}', '--virtual-time-budget=7000',
                '--window-size=1440,1000', '--dump-dom', url]
        r = subprocess.run(args, capture_output=True, encoding='utf-8', errors='replace', timeout=25)
        match = re.search(r'<pre id="dsa-preview-result">(.*?)</pre>', r.stdout)
        assert r.returncode == 0 and match, (unquote(url), r.stderr[-700:])
        return json.loads(match[1])


if __name__ == '__main__':
    assert BUILD.is_dir(), 'Run the website production build first.'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=BUILD)) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}' + quote(COURSE, safe='/')
        try:
            pages = [
                ('00.00 - Problem Solving', '?inspect', 'coldPrompts', 167),
                ('01.00 - Array Scanning and Rank Selection Interview Path', '?inspect&diagram=Guided%20route', 'diagram', True),
                ('01.03 - Kth-Largest or Kth-Smallest Array Value', '?inspect', 'java', 1),
                ('01.01 - Two Sum', '?inspect', 'java', 2),
                ('01.00 - Pair Sum Interview Path', '?inspect&diagram=Triplet%20follow-up', 'diagram', True),
                ('26.03 - Design an LRU Cache', '?inspect&diagram=Recency%20after', 'diagram', True),
                ('28.00 - Greedy Reachability Interview Path', '?inspect&diagram=Guided%20route', 'diagram', True),
                ('29.00 - Matrix Traversal and Mutation Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('30.00 - Disjoint Sets and Spanning Trees Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('31.00 - Shortest Paths and Negative Cycles Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('32.00 - Mutable Range Queries Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('33.00 - String Searching and Pattern Matching Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('34.00 - Graph Structure and Critical Connections Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('35.00 - Sorting and Order-Based Problems Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('36.00 - Advanced Tree and Range Queries Interview Path', '?inspect&diagram=Guided%20comparison', 'diagram', True),
                ('36.01 - Repeated Ancestor and LCA Queries', '?inspect', 'java', 1),
                ('36.02 - Mutable Rooted Subtree Sums', '?inspect', 'java', 1),
                ('36.03 - Mutable Tree Path Sums', '?inspect', 'java', 1),
            ]
            for name, query, field, expected in pages:
                status = browser_state(sys.argv[1], base + quote(name) + query)
                matches = status[field] >= expected if field == 'java' else status[field] == expected
                assert status['sidebar'] and matches, (name, status)
                if field == 'diagram':
                    assert status['defaultClosed'] >= 2 and status['guideOpen'], status
                    if 'Interview Path' in name:
                        assert status['tables'] >= 1, status
                if field == 'java':
                    assert status['defaultClosed'] >= 2, status
                if name == '01.01 - Two Sum':
                    # The URL keeps its old number while labels follow the current filename.
                    assert status['heading'] == '05.01 - Two Sum', status
                    assert status['title'].startswith('05.01 - Two Sum |'), status
                    assert status['problemGroups'] == [
                        '00', '00', *(f'{n:02}' for n in range(1, 37)), '90', '99'
                    ], status
                    assert status['pairProblems'] == [
                        '05.01 - Two Sum', '05.02 - Two Sum II', '05.03 - Closest Pair Sum',
                        '05.04 - Three Sum', '05.05 - Three Sum Closest',
                    ], status
                if name.startswith('28.00'):
                    assert status['greedyProblems'] == ['28.01 - Jump Game', '28.02 - Jump Game II'], status
                if name.startswith('29.00'):
                    assert status['matrixProblems'] == [
                        '29.01 - Spiral Matrix', '29.02 - Rotate Image', '29.03 - Set Matrix Zeroes',
                    ], status
                status.pop('problemGroups')
                status.pop('pairProblems')
                status.pop('greedyProblems')
                status.pop('matrixProblems')
                print(name, status, flush=True)
        finally:
            server.shutdown()
