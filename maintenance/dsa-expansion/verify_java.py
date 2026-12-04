
from pathlib import Path
import json, re, subprocess, tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
PROBLEMS = ROOT / 'Revision Library' / 'Data Structures and Algorithm' / '03 Problem Solving'

def published_java(filename, skip=(), helpers=''):
    note = (PROBLEMS / filename).read_text(encoding='utf-8-sig')
    fences = re.findall(r'^(?:> )?([~]{3}|\x60{3})java[ \t]*\n(.*?)^(?:> )?\1[ \t]*$', note, re.M | re.S)
    blocks = [content for i, (_, content) in enumerate(fences, 1) if i not in skip]
    assert fences and (blocks or helpers), filename
    source = '\n'.join(re.sub(r'^> ?', '', block, flags=re.M) for block in blocks)
    imports = '\n'.join(sorted(set(re.findall(r'^import [^\n]+', source, re.M))))
    source = re.sub(r'^import [^\n]+\n', '', source, flags=re.M)
    return imports, source


def verify_published_imports(files):
    """Compile the new reference snippets without the fixture's convenience imports."""
    if not files:
        return
    with tempfile.TemporaryDirectory(prefix='dsa-published-java-') as temp:
        sources = []
        for index, filename in enumerate(files):
            imports, source = published_java(filename)
            name = f'Published{index}'
            path = Path(temp) / f'{name}.java'
            path.write_text(f'{imports}\nfinal class {name} {{\n{source}\n}}\n', encoding='utf-8')
            sources.append(str(path))
        subprocess.run(['javac', '-encoding', 'UTF-8', *sources], check=True)
    print(f'PASS published imports for {len(files)} new notes', flush=True)


def verify(filename, body, helpers='', skip=(), standalone=False):
    imports, source = published_java(filename, skip, helpers)
    # Standalone demos keep their top-level classes outside the fixture wrapper.
    outer, inner = (source, '') if standalone else ('', source)
    wrapper = """
import java.util.*;
import java.util.concurrent.*;
""" + imports + "\n" + outer + """
public class Verify {
    static void check(boolean condition) {
        if (!condition) throw new AssertionError("contract check failed");
    }
    static void invalid(Runnable operation) {
        try { operation.run(); }
        catch (IllegalArgumentException expected) { return; }
        throw new AssertionError("expected IllegalArgumentException");
    }
""" + inner + '\n' + helpers + '\npublic static void main(String[] args) {\n' + body + '\n}\n}\n'
    with tempfile.TemporaryDirectory(prefix='dsa-verification-') as temp:
        path = Path(temp) / 'Verify.java'
        path.write_text(wrapper, encoding='utf-8')
        subprocess.run(['javac', '-encoding', 'UTF-8', str(path)], check=True)
        subprocess.run(['java', '-cp', temp, 'Verify'], check=True)
    print('PASS', filename, flush=True)

if __name__ == '__main__':
    import sys
    paths = [HERE / 'java-cases.json', HERE / 'retained-java-cases.json']
    filters = sys.argv[1:]
    if '--retained' in filters:
        paths = paths[1:]
        filters.remove('--retained')
    for path in paths:
        if not path.exists():
            continue
        rows = [row for row in json.loads(path.read_text(encoding='utf-8'))
                if not filters or any(row[0].startswith(prefix) for prefix in filters)]
        if path.name == 'java-cases.json':
            verify_published_imports([row[0] for row in rows])
        for filename, body, *options in rows:
            verify(filename, body, *options)
