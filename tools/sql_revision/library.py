"""Read the vault without Obsidian, a Git checkout or a database."""
import collections
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1] / 'Revision Library' / 'SQL and PostgreSQL Engineering'
CORE = ('01', '02', '03', '10', '11', '12', '13')
COMPANIONS = tuple(str(i) for i in range(15, 25))
FENCE = re.compile(r'^~~~(sql|postgresql)[ \t]*\n(.*?)^~~~[ \t]*$', re.M | re.S)


def require(condition, label):
    if not condition:
        raise AssertionError(label)


class Library:
    def __init__(self):
        self.notes = {}
        self.ids = {}
        self.sql = {}
        self.requested = set()
        for path in sorted(ROOT.rglob('*.md')):
            title, key = path.stem, path.name[:5]
            require(re.fullmatch(r'\d\d\.\d\d', key) and key not in self.notes,
                    f'Invalid or duplicate ID: {path}')
            body = path.read_text(encoding='utf-8-sig')
            self.notes[key] = body
            self.ids[title] = key
            blocks = FENCE.findall(body)
            require(len(blocks)==len(re.findall(r'(?mi)^~~~(?:sql|postgresql)\b',body)),
                    f'{key}: skipped SQL fence')
            for lang, sql in blocks:
                self.sql.setdefault((key, lang), []).append(sql)

    def blocks(self, key, lang='sql'):
        self.requested.add((key, lang))
        return list(self.sql.get((key, lang), []))

    def validate(self):
        links = collections.defaultdict(set)
        for key, text in self.notes.items():
            require(text.count('~~~') % 2 == 0 and not re.search(
                r'(?m)^(<<<<<<<|>>>>>>>|\[\[undefined)', text), f'{key}: malformed markup')
            headers = re.findall(r'^#+ (.+)$', text, re.M)
            require(headers and len(headers) == len(set(headers)), f'{key}: missing/duplicate heading')
            for link in re.findall(r'\[\[([^\]|]+)', text):
                title, _, anchor = link.rstrip(chr(92)).partition('#')
                target = self.ids.get(title) if title else key
                require(target, f'{key}: missing link {title}')
                if anchor:
                    require(re.search(r'^#+ '+re.escape(anchor)+r'\s*$', self.notes[target], re.M),
                            f'{key}: missing section {link}')
                links[key].add(target)
        seen, todo = set(), ['00.00']
        while todo:
            key = todo.pop()
            if key not in seen:
                seen.add(key)
                todo.extend(links[key])
        require(seen == set(self.notes), f'Orphan notes: {set(self.notes)-seen}')
        groups = [{k for k in seen if k[:2] in prefixes and not k.endswith('.00')}
                  for prefixes in (CORE, COMPANIONS)]
        core, companions = groups
        require((len(core),len(companions)) == (96,69), 'Unexpected chapter coverage')
        for k in companions:
            home = k[:3]+'00'
            require(k in links[home] and home in links[k], f'{k}: missing collection link')
        overview = self.notes['00.06']
        entries = [k for k in re.findall(r'\[\[(\d\d\.\d\d)', overview) if k in companions]
        require(len(entries) == len(set(entries)) == 69, 'Companion must occur once in map')
        routes = overview.split('\n### ')[1:]
        require(len(routes) == 20, 'Expected 20 companion routes')
        targets, main = [], []
        for i, route in enumerate(routes):
            key = f'14.0{1+i//4}'
            title = route.splitlines()[0]
            section = '\n## '+title+'\n'
            require(section in self.notes[key] and '#'+title+'|' in route, title)
            part = self.notes[key].split(section)[1].split('\n## ')[0]
            require(any(k in companions for k in re.findall(r'\[\[(\d\d\.\d\d)', route)), title)
            for token in ('**Before you start**','**First failure**','**Resume here**',
                          '**Decision**','**Optional comparison**','#'+title+'|Follow the evidence'):
                require(part.count(token)==1, f'{title}: {token}')
            stages = part.split('**Optional cases**')[0].split('\n### ')[1:]
            require(len(stages)==3, title)
            for level, stage in zip(('Beginner','Intermediate','Advanced'), stages):
                require(stage.startswith(level+' · '+title+'\n') and '- [[' in stage, title)
            main.extend(re.findall(r'^- \[\[(\d\d\.\d\d)', part.split('**Optional cases**')[0], re.M))
            targets.extend(re.findall(r'^- \[\[([^\]|]+)',part,re.M))
            for domain in ('ShopKart','Fintech','Stockbroking','Chat'):
                require(' · '+domain+']]' in part.split('**Optional cases**')[0], title+' '+domain)
        require(len(main)==196 and set(main)==core and len(targets)==len(set(targets))==216,
                'Core chapter coverage or repeated route targets')
        aliases = re.findall(r'\[\[([^\]|]+#[^\]|]+)\|([^\]]+)\]\]',self.notes['14.06'])
        require(len(aliases)==len(set(aliases)) and len(aliases)>=66, 'Missing or duplicate aliases')
        return f'{len(seen)} connected notes, 96 + 69 chapters, 20 routes, 216 distinct targets'

    def inventory(self):
        return {f'{key} {lang}': {'blocks':len(items), 'usage':
                'selected by test module' if (key,lang) in self.requested else
                'reference, multi-session or unselected'}
                for (key,lang),items in sorted(self.sql.items())}
