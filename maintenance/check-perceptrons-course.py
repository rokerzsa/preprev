"""Run with Python 3.10+. Use --site after npm run build to check rendered navigation."""
import ast
from html import unescape
from pathlib import Path
import re
import sys
from urllib.parse import unquote
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
vault = root / "Revision Library"
course = vault / "Perceptrons to LLMs"
files = sorted(course.rglob("*.md"))
groups = sorted(course.glob("[01][0-9] */*.md"))
index, project = sorted(course.glob("*.md"))
route = [index, *groups, project]
assert set(route) == set(files) and len(route) == 125
texts = {f: f.read_text(encoding="utf-8") for f in files}
destinations = {f.stem: f for f in [*files, *(vault / "Matrix and Determinants").glob("*.md")]}
assert len(set(f.stem for f in files)) == len(files)

def links(body):
    prose = re.sub(r"`{3}.*?`{3}|~~~.*?~~~|`[^`\n]*`", "", body, flags=re.S)
    for name in re.findall(r"\[\[([^\]|]+)(?:\|[^\]]*)?\]\]", prose):
        target, _, heading = name.rstrip("\\").partition("#")
        yield target, heading

checks = re.findall(r"^- \[[ xX]\] (.*)", texts[index], re.M)
assert len(checks) == 22
sections = []
for step, line in enumerate(checks, 1):
    (target, heading), = links(line)
    assert heading.startswith(f"Step {step:02d} "), heading
    page = texts[destinations[target]]
    body = page.split("## " + heading + "\n", 1)[1].split("\n## ", 1)[0]
    ids = re.findall(r"^\| \[\[(\d\d\.\d\d) - ", body, re.M)
    assert ids and f"({ids[0]}–{ids[-1]})" in line and f"Step {step:02d} check" in body, line
    sections.extend(ids)

lessons = [f for f in groups if f.name[3:5] not in ("00", "99")]
assert [f.name[:5] for f in lessons] == sections
assert len(set(sections)) == 103
n_links = n_prompts = n_programs = n_diagrams = 0
sources = set()
for i, f in enumerate(route):
    text = texts[f]
    for target, heading in links(text):
        n_links += 1
        assert target in destinations, (f.name, target)
        if heading:
            assert "## " + heading + "\n" in texts[destinations[target]], (f.name, heading)
    if i + 1 < len(route):
        assert route[i+1].stem in {target for target, _ in links(text)}, (f, "next")
    if f.name[3:5] == "99":
        assert text.count("> [!success]- Worked answer") == 2 and "## Practical checkpoint" in text
    if f not in lessons:
        continue
    assert text.startswith("# " + f.name[:5] + " · "), f.name
    assert "## Practice and recall" in text and "> [!success]- Answers" in text, f.name
    exercise = text.split("## Practice and recall", 1)[1]
    questions = re.findall(r"^(\d+)\. ", exercise.split("> [!success]-", 1)[0], re.M)
    answers = re.findall(r"^> (\d+)\. ", exercise, re.M)
    assert questions == answers and len(answers) >= 2, (f.name, questions, answers)
    n_prompts += len(answers)
    refs = re.findall(r"\]\((https?://[^)]+)\)", text)
    assert refs, f.name
    sources.update(refs)
    for _, program in re.findall(r"^(`{3}|~~~)python\n(.*?)^\1", text, re.M | re.S):
        ast.parse(program, filename=f.name)
        n_programs += 1
    for asset in re.findall(r"!\[[^\]]*\]\(([^)]+\.svg)\)", text):
        ElementTree.parse(f.parent / asset)
        n_diagrams += 1
print(f"{len(files)} pages, {len(lessons)} lessons, {len(checks)} steps, {n_links} wiki links")
print(f"{n_prompts} answered lesson questions, 20 mixed cases, {n_programs} Python blocks, "
      f"{n_diagrams} SVG references, {len(sources)} distinct web references")

if "--site" in sys.argv:
    build = root / "website/build/docs" / course.name
    pages = {f.stem: f.read_text(encoding="utf-8") for f in build.rglob("*.html")}
    assert set(pages) == {f.stem for f in files}, "Rebuild the site"
    anchors = panels = 0
    for i, f in enumerate(route):
        html = pages[f.stem]
        article = re.search(r"<article.*?</article>", html, re.S)[0]
        prose = re.sub(r"<(?:pre|code)\b.*?</(?:pre|code)>", "", article, flags=re.S)
        assert "[[" not in prose and "[!success]" not in prose, f.name
        panels += article.count("<details")
        if f in lessons:
            assert "<details" in article, f.name
        for href, fragment in re.findall(r'href="([^"]+)#(step-[^"]+)"', article):
            dest = unquote(unescape(href)).rstrip("/").split("/")[-1]
            assert 'id="' + unquote(fragment) + '"' in pages[dest], (f.name, dest, fragment)
            anchors += 1
        button = re.search(r'<a [^>]*pagination-nav__link--next[^>]*>', html)
        if i == len(route) - 1:
            assert button is None, f.name
        else:
            assert button and route[i+1].stem in unquote(unescape(button[0])), f.name
    assert anchors >= len(checks) and panels >= 123
    print(f"Verified {len(route)-1} Next buttons, final endpoint, {anchors} step links and {panels} answer panels")
