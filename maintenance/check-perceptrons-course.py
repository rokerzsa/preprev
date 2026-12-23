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
files = sorted(course.rglob("*.md"))
groups = sorted(course.glob("[01][0-9] */*.md"))
index, project = sorted(course.glob("*.md"))
route = [index, *groups, project]
assert set(route) == set(files) and len(route) == 125
matrix = sorted((vault / "Matrix and Determinants").glob("01.0[1-4] - *.md"))
assert len(matrix) == 4
texts = {f: f.read_text(encoding="utf-8") for f in files}
lab = course / "autocomplete.py"
ast.parse(lab.read_text(encoding="utf-8"))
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
diagrams = {}
downloads = set()
for i, f in enumerate(route):
    text = texts[f]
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
assert index in downloads and project in downloads
for page, target in zip([index, *matrix], [*matrix, groups[0]]):
    assert target.stem in {name for name, _ in links(page.read_text(encoding="utf-8"))}, page
assert n_diagrams >= 14 and n_programs >= 46
assert "Worked answer" in texts[project] and "torch.testing.assert_close" in texts[project]
print(f"{len(files)} pages, {len(lessons)} lessons, {len(checks)} steps, {n_links} wiki links")
print(f"{n_prompts} answered lesson questions, 20 mixed cases, {n_programs} Python blocks, "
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
    build = root / "website/build/docs" / course.name
    pages = {f.stem: f.read_text(encoding="utf-8") for f in build.rglob("*.html")}
    assert set(pages) == {f.stem for f in files}, "Rebuild the site"
    anchors = panels = 0
    for i, f in enumerate(route):
        html = pages[f.stem]
        article = re.search(r"<article.*?</article>", html, re.S)[0]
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
        for href, fragment in re.findall(r'href="([^"]+)#(step-[^"]+)"', article):
            dest = unquote(unescape(href)).rstrip("/").split("/")[-1]
            assert 'id="' + unquote(fragment) + '"' in pages[dest], (f.name, dest, fragment)
            anchors += 1
        button = re.search(r'<a [^>]*pagination-nav__link--next[^>]*>', html)
        if i == len(route) - 1:
            assert button is None, f.name
        else:
            assert button and route[i+1].stem in unquote(unescape(button[0])), f.name
    assert anchors >= len(checks) and panels >= 124
    for page, target in zip(matrix, [*matrix[1:], groups[0]]):
        html = (build.parent / page.parent.name / (page.stem + ".html")).read_text(encoding="utf-8")
        article = re.search(r"<article.*?</article>", html, re.S)[0]
        assert any(target.stem in unquote(unescape(url))
                   for url in re.findall(r'href="([^"]+)"', article)), page
    assert "Return to Perceptrons to LLMs" in article
    print("Verified the optional four-page matrix route and its return to step 01")
    print(f"Matched {n_links} wiki link destinations in the generated articles")
    print(f"Checked {n_diagrams} rendered diagrams and lab links on {len(downloads)} pages")
    print(f"Verified {len(route)-1} Next buttons, final endpoint, {anchors} step links and {panels} answer panels")
