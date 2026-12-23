"""Python 3.10+. Add --examples to run the lesson cells, --lab for the CPU project,
and --site after building the website. Run code only from a trusted checkout.
"""
import ast
import base64
from collections import Counter
from html import unescape
import json
import math
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from urllib.parse import unquote
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
vault = root / "Revision Library"
course = vault / "Perceptrons to LLMs"
maths = vault / "Mathematics for ML"
index, project = sorted(course.glob("*.md"))
math_index, = maths.glob("*.md")
math_route = [math_index, *sorted(maths.glob("?? */*.md"))]
ai_route = [index, *sorted(course.glob("?? */*.md")), project]
route = math_route + ai_route
files = [*maths.rglob("*.md"), *course.rglob("*.md")]
assert set(route) == set(files) and (len(math_route), len(ai_route)) == (36, 103)
linear = maths / "01 Linear Algebra"
matrix = sorted(linear.glob("01.0[1-4] - *.md"))
calculus, = maths.glob("02 */02.00 - *.md")
assert len(matrix) == 4
texts = {f: f.read_text(encoding="utf-8") for f in files}
lab = course / "autocomplete.py"
ast.parse(lab.read_text(encoding="utf-8"))
destinations = {f.stem: f for f in files}
stems = Counter(f.stem.casefold() for f in vault.rglob("*.md"))
assert all(stems[f.stem.casefold()] == 1 for f in files), "Ambiguous Obsidian note"


def links(body):
    prose = re.sub(r"`{3}.*?`{3}|~~~.*?~~~|`[^`\n]*`", "", body, flags=re.S)
    for name in re.findall(r"\[\[([^\]|]+)(?:\|[^\]]*)?\]\]", prose):
        target, _, heading = name.rstrip("\\").partition("#")
        yield target, heading


def note_title(note):
    return re.search(r"^# (.+)$", texts[note], re.M)[1]


def check_course(pages, step_count, lesson_count):
    checks = re.findall(r"^- \[[ xX]\] (.*)", texts[pages[0]], re.M)
    assert len(checks) == step_count
    lessons = [p for p in pages if p.parent != pages[0].parent and p.name[3:5] not in ("00", "99")]
    covered = []
    for step, line in enumerate(checks, 1):
        (target, heading), = links(line)
        assert heading.startswith(f"Step {step:02d} ") and f"|{heading[5:]}]]" in line, line
        page = texts[destinations[target]]
        body = page.split("## " + heading + "\n", 1)[1].split("\n## ", 1)[0]
        rows = [destinations[name] for row in body.splitlines() if row.startswith("| [[")
                for name, _ in links(row) if destinations[name] in lessons]
        assert rows and f"({rows[0].name[:5]}–{rows[-1].name[:5]})" in line, line
        assert f"Step {step:02d} check" in body
        for lesson in rows:
            assert f"[[{lesson.stem}\\|{note_title(lesson)}]]" in body, (lesson, "Overview title mismatch")
            assert (target, heading) in links(texts[lesson]), lesson
            assert f"|Step {step:02d} of {step_count}]]" in texts[lesson], lesson
        covered.extend(rows)
    assert lessons == covered and len(lessons) == lesson_count
    for current, following in zip(pages, pages[1:]):
        assert following.stem in {name for name, _ in links(texts[current])}, current
        if following.name[3:5] == "99":
            # Check the navigation line separately. Review exercises may also link to the last lesson.
            navigation = texts[following].split("# " + note_title(following) + "\n\n", 1)[1].splitlines()[0]
            overview, = following.parent.glob("??.00 - *.md")
            expected = [current.stem, overview.stem, pages[0].stem]
            assert [target for target, _ in links(navigation)] == expected, (following, "Practice navigation")
    return lessons


lessons = check_course(math_route, 7, 29) + check_course(ai_route, 18, 85)
# Obsidian interprets unescaped alias separators in tables as column boundaries.
# Check the source before the website preprocessor repairs them.
def check_table_links(note, text):
    for line_number, line in enumerate(text.splitlines(), 1):
        if line.lstrip().startswith("|"):
            assert not re.search(r"\[\[[^\]\n|]+(?<!\\)\|", line), (
                note.name, line_number, "Unescaped wiki link in table"
            )


setup_heading = "Set up once for the examples"
torch_lesson, = course.glob("02 */02.09 - *.md")
for entry in (math_index, math_route[-1], ai_route[1], torch_lesson):
    assert (index.stem, setup_heading) in links(texts[entry]), (entry, "Missing AI setup link")
setup = texts[index].split("## " + setup_heading + "\n", 1)[1].split("\n## ", 1)[0]
assert ai_route[1].stem in {target for target, _ in links(setup)}, "Missing return from setup"
assert all(package in setup for package in ("numpy", "torch", "matplotlib", "scikit-learn"))


n_links = n_prompts = n_programs = n_diagrams = linear_prompts = 0
sources = set()
diagrams = {}
downloads = set()
for f in route:
    text = texts[f]
    check_table_links(f, text)
    if f.parent not in (course, maths) and f.name[3:5] in ("00", "99"):
        number, topic = f.parent.name.split(" ", 1)
        expected = f"{number} · {topic}"
        if f.name[3:5] == "99":
            expected += " — Mixed Practice"
        assert f.name.startswith(number + "."), f.name
        assert re.findall(r"^# (.+)$", text, re.M) == [expected], (f.name, expected)
    for href in re.findall(r"\]\(([^)]+\.py)\)", text):
        if href.startswith(("https://", "http://")):
            continue
        assert (f.parent / href).resolve() == lab, (f.name, href)
        downloads.add(f)
    for _, program in re.findall(r"^(`{3}|~~~)python\n(.*?)^\1", text, re.M | re.S):
        ast.parse(program, filename=f.name)
        n_programs += 1
    for asset in re.findall(r"!\[[^\]]*\]\(([^)]+\.svg)\)", text):
        assert text.index(asset) < text.index("## Practice and recall"), (f.name, asset)
        image = f.parent / asset
        svg = ElementTree.parse(image).getroot()
        assert svg.findtext("{*}title") and svg.findtext("{*}desc"), image
        diagrams.setdefault(f, []).append(image)
        n_diagrams += 1
    for target, heading in links(text):
        n_links += 1
        assert target in destinations, (f.name, target)
        if heading:
            assert "## " + heading + "\n" in texts[destinations[target]], (f.name, heading)
    if f.name[3:5] == "99":
        if f.parent == linear:
            exercise = text.split("## Mixed practice", 1)[1]
            questions, answers = exercise.split("> [!success]- Answers and reasoning")
            for body, prefix in [(questions, ""), (answers, "> ")]:
                assert re.findall(r"^" + prefix + r"(\d+)\. ", body, re.M) == list("12345678")
        else:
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
    if f.parent == linear:
        linear_prompts += len(answers)
    refs = re.findall(r"\]\((https?://[^)]+)\)", text)
    assert refs, f.name
    sources.update(refs)
assert sum(f.name[3:5] == "99" for f in files) == 11
assert index in downloads and project in downloads
for source, target in [(index, matrix[0]), (matrix[-1], calculus),
                       (math_route[-1], ai_route[1]), (index, ai_route[2])]:
    assert target.stem in {name for name, _ in links(texts[source])}, source
assert n_diagrams == 23 and n_programs >= 46
assert linear_prompts >= 48 and n_prompts - linear_prompts >= 306
assert "Worked answer" in texts[project] and "torch.testing.assert_close" in texts[project]
print(f"{len(files)} pages, {len(lessons)} lessons, 25 steps, {n_links} wiki links")
print(f"{n_prompts} answered lesson questions, 20 mixed cases plus 8 linear algebra problems, {n_programs} Python blocks, "
      f"{n_diagrams} SVG references, {len(sources)} distinct web references")

if "--examples" in sys.argv:
    # Use one notebook-like namespace for the decoder, recovery, cache and final trace.
    os.environ["MPLBACKEND"] = "Agg"
    import torch
    torch.set_num_threads(1)
    namespace = {"__name__": "__main__"}
    executed = 0
    for f in route:
        for block in re.finditer(r"^(`{3}|~~~)python\n(.*?)^\1", texts[f], re.M | re.S):
            padded = "\n" * texts[f][:block.start(2)].count("\n") + block[2]
            exec(compile(padded, str(f), "exec"), namespace)
            executed += 1
    assert executed == n_programs
    print(f"Executed {executed} Python blocks in reading order")

if "--lab" in sys.argv:
    # Use fresh processes and the same files a learner would keep between lessons.
    with tempfile.TemporaryDirectory(prefix="llm-course-") as scratch:
        folder = Path(scratch)
        shutil.copyfile(lab, folder / lab.name)
        subprocess.run([sys.executable, "-c",
                        "import autocomplete as a; m, _ = a.make_data(); "
                        "assert a.encode('?', m['vocab']) == [m['vocab'].index('<unk>')]"],
                       cwd=folder, check=True)
        out = folder / "course-output"
        def read(name):
            return json.loads((out / name).read_text(encoding="utf-8"))

        for stage in ["baselines", "recurrent", "gpt", "test", "finetune", "benchmark"]:
            subprocess.run([sys.executable, lab.name, stage], cwd=folder, check=True)
            if stage == "gpt":
                original = (out / "gpt.pt").read_bytes()
        assert original == (out / "gpt.pt").read_bytes()
        experiment = read("experiment.json")
        assert len(experiment["vocab"]) == 27
        assert experiment["target_indices"] == list(range(2, 20))
        split = experiment["splits"]
        assert [len(split[k]) for k in ("train", "validation", "test")] == [24, 6, 6]
        assert len(set(sum(split.values(), []))) == 36
        for name in ("bigram", "mlp", "rnn", "lstm", "gpt", "no_positions"):
            for result in [read(name + ".json"), read("test.json")[name]]:
                assert result["targets"] == 108
                assert math.isclose(math.exp(result["loss"]), result["perplexity"])
                assert result["sample"].startswith(experiment["prompt"])
        sft = read("sft.json")
        assert sft["scored_targets"] == 12 and sft["max_topic_effect"] > 0
        assert math.isfinite(sft["after"]) and sft["before"] != sft["after"]
        bench = read("benchmark.json")
        assert bench["max_logit_error"] < 0.0001
        assert [r["retained_kv_bytes"] for r in bench["timings"]] == [0, 3840, 0, 6912]
        print("Fresh-process project, scores, supervised update and cache checks passed")

if "--site" in sys.argv:
    build = root / "website/build/docs"
    pages = {f.stem: (build / f.relative_to(vault).with_suffix(".html")).read_text(encoding="utf-8")
             for f in files}
    search_file, = build.parent.glob("search-index-*.json")
    titles = json.loads(search_file.read_text(encoding="utf-8"))[0]["documents"]
    indexed = Counter(unquote(row["u"]).removeprefix("/preprev/docs/") for row in titles)
    search_titles = {unquote(row["u"]).removeprefix("/preprev/docs/"): row["t"] for row in titles}
    for note in files:
        path = note.relative_to(vault).with_suffix("").as_posix()
        assert indexed[path] == 1, note
        assert search_titles[path] == note_title(note), (note, search_titles[path])
    for topic in ("determinants", "gradient descent"):
        assert any(topic in row["t"].lower() and "/Mathematics for ML/" in unquote(row["u"])
                   for row in titles), topic
    redirects = json.loads((root / "website/src/course-redirects.json").read_text(encoding="utf-8"))
    assert len(redirects) == len(set(redirects.values())) == 136
    for old, new in redirects.items():
        assert not indexed[old], old
        page = (build / (old + ".html")).read_text(encoding="utf-8")
        href = re.search(r'<a href="([^"]+)"', page)[1]
        assert ((build / old).parent / unquote(href)).resolve() == (build / new).resolve(), old
        assert (build / (new + ".html")).is_file(), new
    # Both retained URLs have historical fragment aliases in the browser module.
    aliases = (root / "website/src/course-bookmarks.js").read_text(encoding="utf-8")
    for fragment in re.findall(r"\['[^']+', '([^']+)'\]", aliases):
        assert any(f'id="{fragment}"' in pages[p.stem] for p in (index, project)), fragment
    anchors = panels = 0
    for i, f in enumerate(route):
        html = pages[f.stem]
        article = re.search(r"<article.*?</article>", html, re.S)[0]
        heading = re.search(r"<h1\b[^>]*>(.*?)</h1>", article, re.S)
        assert heading and unescape(re.sub(r"<[^>]+>", "", heading[1])) == note_title(f), f
        expected = Counter(name for name, _ in links(texts[f]))
        rendered = Counter(unquote(unescape(url)).split("#")[0].rstrip("/").split("/")[-1]
                           for url in re.findall(r'href="([^"]+)"', article))
        assert not expected - rendered, (f.name, expected - rendered)
        if f in downloads:
            urls = re.findall(r'href="(/[^"]+\.py)"', article)
            assert urls, f.name
            for url in urls:
                path = root / "website/build" / unquote(url).removeprefix("/preprev/")
                assert path.read_bytes() == lab.read_bytes(), (f.name, path)
        if f in diagrams:
            images = re.findall(r'<img [^>]*src="([^"]+)"', article)
            assert len(images) == len(diagrams[f]), f.name
            for url, source in zip(images, diagrams[f]):
                if url.startswith("data:image/svg+xml;base64,"):
                    content = base64.b64decode(url.split(",", 1)[1])
                else:
                    content = (root / "website/build" / unquote(url).removeprefix("/preprev/")).read_bytes()
                assert content.replace(b"\r\n", b"\n") == source.read_bytes().replace(b"\r\n", b"\n"), source
        prose = re.sub(r"<(?:pre|code)\b.*?</(?:pre|code)>", "", article, flags=re.S)
        assert "[[" not in prose and "[!success]" not in prose, f.name
        panels += article.count("<details")
        if f in lessons:
            assert "<details" in article, f.name
        for href, fragment in re.findall(r'href="(/preprev/docs/[^"#]+)#([^"]+)"', article):
            dest = unquote(unescape(href)).rstrip("/").split("/")[-1]
            assert 'id="' + unquote(fragment) + '"' in pages[dest], (f.name, dest, fragment)
            anchors += 1
        previous = re.search(r'<a [^>]*pagination-nav__link--prev[^>]*>', html)
        if f in (math_index, index):
            assert previous is None, f.name
        else:
            assert previous and route[i-1].stem in unquote(unescape(previous[0])), f.name
        button = re.search(r'<a [^>]*pagination-nav__link--next[^>]*>', html)
        if f in (math_route[-1], project):
            assert button is None, f.name
        else:
            assert button and route[i+1].stem in unquote(unescape(button[0])), f.name
    assert anchors >= 25 and panels >= 136
    print(f"Verified all {len(files)} titles in HTML and search, plus {len(redirects)} legacy redirects")
    print(f"Matched {n_links} wiki link destinations in the generated articles")
    print(f"Checked {n_diagrams} rendered diagrams and lab links on {len(downloads)} pages")
    print(f"Verified {len(route)-2} Next/Previous pairs, both endpoints, {anchors} heading links and {panels} answer panels")
