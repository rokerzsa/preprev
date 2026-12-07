"""Check original-note preservation, canonical navigation, and stable published routes."""

from collections import Counter
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
FOLDER = ROOT / 'Revision Library' / 'Data Structures and Algorithm' / '03 Problem Solving'
MAPPING = json.loads((HERE / 'filename-map.json').read_text(encoding='utf-8'))
SAVED_SLUGS = json.loads((HERE / 'baseline-slugs.json').read_text(encoding='utf-8'))


def body(content):
    return re.sub(r'\A---\n.*?\n---\n', '', content, count=1, flags=re.S).strip()


def check_relocation(baseline, migration, present):
    """Audit the original relocation at its commit; later edits are intentionally allowed."""
    for old, new in sorted(MAPPING.items()):
        assert new in present, (old, new)
        if old != new:
            assert old not in present, old
        relative = (FOLDER / f'{old}.md').relative_to(ROOT).as_posix()
        before = subprocess.check_output(['git', 'show', f'{baseline}:{relative}'], cwd=ROOT)
        before = body(before.decode('utf-8-sig').replace('\r\n', '\n'))
        migrated_path = (FOLDER / f'{new}.md').relative_to(ROOT).as_posix()
        migrated = subprocess.check_output(['git', 'show', f'{migration}:{migrated_path}'], cwd=ROOT)
        after = body(migrated.decode('utf-8-sig').replace('\r\n', '\n'))
        if old.startswith('00.'):
            for heading in re.findall(r'^## .+$', before, re.M):
                if heading in ('## Connected interview paths (17)', '## Independent comparison set'):
                    continue
                assert heading in after, (new, heading)
            continue
        # Compare retained content after rewriting exact note targets, including text in folded blocks.
        for name, dest in MAPPING.items():
            before = before.replace('[[' + name + '|', '[[' + dest + '|')
            before = before.replace('[[' + name + '\\|', '[[' + dest + '\\|')
            before = before.replace('[[' + name + '#', '[[' + dest + '#')
            before = before.replace('[[' + name + ']]', '[[' + dest + ']]')
        current = iter(after.splitlines())
        for line in before.splitlines():
            if line.strip():
                assert any(line.rstrip() == candidate.rstrip() for candidate in current), (new, line)


def check_navigation(present):
    index = present['00.00 - Problem Solving'].read_text(encoding='utf-8')
    toc, cold = index.split('## Cold attempt directory', 1)
    cold = cold.split('## Interview practice flow', 1)[0]
    ids = [name[:5] for name in present]
    assert len(ids) == len(set(ids))
    groups = range(1, 37)
    assert re.findall(r'^### (\d{2}) · ', toc, re.M) == [
        *(f'{number:02}' for number in groups), '90', '99',
    ]
    exercise = {
        name for name, path in present.items() if int(name[:2]) in groups
        and re.search(r'^## (?:Contract|Prompt)\s*$', path.read_text(encoding='utf-8'), re.M)
    }
    listing = re.findall(r'^- .*?\[\[([^|\]]+)\|[^\]]+\]\]$', cold, re.M)
    assert Counter(listing) == Counter(exercise), (exercise - set(listing), set(listing) - exercise)
    count_in_prose = re.search(r'The (\d+) titles below link directly', cold)
    assert count_in_prose and int(count_in_prose[1]) == len(exercise), 'Stale cold-directory count'
    for number in groups:
        prefix = f'{number:02}.'
        guide = next(p for name, p in present.items() if name.startswith(prefix + '00 - '))
        content = guide.read_text(encoding='utf-8')
        assert 'mermaid' in content and '|---|' in content, (guide.name, 'comparison or diagram missing')
        for name in exercise:
            if name.startswith(prefix):
                assert '[[' + name in content, (guide.name, name)
    additions = json.loads((HERE / 'java-cases.json').read_text(encoding='utf-8'))
    for filename, *_ in additions:
        name = Path(filename).stem
        assert name in exercise, name
        note = present[name].read_text(encoding='utf-8')
        visible, folded = note.split('> [!hint]- Intermediate approach checkpoint', 1)
        assert '## Contract' in visible and 'Try first' in visible, name
        checkpoint = folded.split('\n\n', 1)[0]
        assert '?' in checkpoint, (name, 'checkpoint has no question')
        assert re.search(r'^> \[!abstract\]- Related (?:group )?practice\n> .*\[\[', note, re.M), name
    for name in present:
        if name == '00.00 - Problem Solving':
            continue
        assert f'[[{name}|' in toc, name
    return len(exercise)


def check_routes():
    directory = ROOT / 'website/.docusaurus/docusaurus-plugin-content-docs/default'
    current = {}
    for file in directory.glob('*data-structures-and-algorithm-03-problem-solving-*.json'):
        absolute = str(file.resolve())
        if len(absolute) >= 250 and absolute[1:3] == ':\\':
            file = Path('\\\\?\\' + absolute)
        doc = json.loads(file.read_text(encoding='utf-8'))
        name = Path(doc['source']).stem
        assert doc['title'] == name, (name, doc['title'])
        current[name] = unquote(doc['slug'])
    assert set(current) == {p.stem for p in FOLDER.glob('*.md')}, 'Incomplete numbered title metadata'
    for old, slug in SAVED_SLUGS.items():
        assert current.get(MAPPING[old]) == slug, (old, slug, current.get(MAPPING[old]))
    print(f'{len(SAVED_SLUGS)} baseline public slugs preserved')
    print(f'{len(current)} Docusaurus titles match their numbered filenames')


if __name__ == '__main__':
    manifest = (HERE / 'coverage-and-migration.md').read_text(encoding='utf-8')
    baseline = re.search(r'^Baseline commit: (\w+)', manifest, re.M)[1]
    migration = re.search(r'^Migration commit: (\w+)', manifest, re.M)[1]
    present = {p.stem: p for p in FOLDER.glob('*.md')}
    check_relocation(baseline, migration, present)
    print(f'{len(MAPPING)} original notes accounted for; {len(MAPPING) - 2} bodies checked at the migration commit')
    print(f'{check_navigation(present)} unique cold prompts across 36 groups')
    check_routes()
