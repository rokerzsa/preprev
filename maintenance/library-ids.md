# Permanent library references

Run the commands from the repository root with Node 24 and Git. Install the website dependencies once with `npm ci` in `website`. The [registry](library-ids.jsonl) is the shared source of IDs. Keep it in version control alongside the lessons. The Markdown, links, ranks, URLs and learner progress keys retain their existing formats.

## Look up an ID

```sh
node maintenance/library-ids.cjs find HLD-023
node maintenance/library-ids.cjs search "Ride Matching"
node maintenance/library-ids.cjs list SD-CS-014-W
node maintenance/library-ids.cjs browse
```

Use `find` for an exact ID or alias. Use `list` to see every entry in the containing file. Source line numbers are calculated on demand. Catalog-only activities resolve to the file and activity name. The CLI searches stored labels, which can be abbreviated. For full labels, use `browse` and open `output/library-references.html`. Select an ID to copy it. Rebuild the offline page after edits. Keep it local because it includes unpublished notes.

| Reference | Meaning |
| --- | --- |
| `SD-F-000100` | Payments worked design file |
| `SD-T-001970` | Follow one attempt in that file |
| `SD-CS-014`, `SD-CS-014-P`, `SD-CS-014-W` | Case entry, prompt and worked design. The entry opens the prompt. |
| `HLD-023` | Original permanent interview question |
| `AI:1.01`, `SD:01.01` | Scoped AI directory cue and design revision index row |
| `problem:dsa:largest-and-smallest-array-values` | Original problem key in the progress namespace |

## Author a course

1. Register the course directory and a unique key in [courses.json](../website/src/courses.json). Use letters and digits, starting with a letter. The uppercase key is the permanent namespace. The original design and interview bank keys use SD and SDE. VAULT is reserved for vault settings. Keep a namespace even after a course changes its display name.
2. Give each independently teachable topic a distinct Markdown heading. Use separate files for prompts and worked solutions where appropriate. A multi-topic page needs a heading for each independent lesson. Put code and pseudo-headings inside fences. Give repeated headings descriptive parents and use a distinct first cell for each topic in a table. Avoid identical sibling labels. When two siblings have identical text and context, their occurrence is the only available distinction.
3. Every tracked or new, nonignored file inside Revision Library receives a file ID, including exercises, data, illustrations, editorial material and settings. Markdown headings, table body rows, list entries starting with a paragraph, top-level bold leads and anchored progress activities receive topic IDs. A single concept can have several addressable parts. Ordinary sentences, examples inside code fences and YAML fields do not define separate topics. Promote a concept buried in prose to a heading before referring to it separately.
4. Keep existing question, problem and progress IDs. Register any new source of permanent aliases in the scanner and add a test. Give new design cases an unused number in the permanent case map. Never assign by current course position.
5. Run `node maintenance/library-ids.cjs update` and inspect the appended entries. Run `node maintenance/library-ids.cjs check`, then run `npm test` and `npm run build` in website. Include registry changes with content changes. Do not publish a new allocation until it is merged. If another branch used the same numbers, take the merged registry and rerun the update for the still-unpublished additions.

## Move, rename or retire

Each namespace has independent six-digit file (F) and topic (T) counters. New entries take the next number. Use the entire ID in reviews and issue references. Never derive it from the title, directory, current line, section number or rank.

Reordering distinct topics does not require an update. Updating an identity-bearing label, moving a topic to another file or renaming a file requires an explicit mapping. Stage file deletions and renames with Git first. Run the check to identify unmatched records. A file move carries unchanged child references with it.

Create a temporary JSON object mapping permanent IDs to their new vault-relative destinations. Use forward slashes. For a topic append its current one-based source line and kind. The line is used only to select the new destination. A progress activity uses its progress anchor in place of the line. This fictional example moves a file, renames a section and retires a different entry.

```json
{
  "DEMO-F-000001": "Example Course/Storage.md",
  "DEMO-T-000001": "Example Course/Storage.md:12:h2",
  "DEMO-T-000002": null
}
```

Run `node maintenance/library-ids.cjs update tmp/moves.json`, then check again. Use null only for intentional retirements. Retire or move all children of a removed file. Keep the ID on the continuing topic when splitting a lesson and allocate new IDs for additional topics. An unrelated replacement at the same path and label needs an explicit retirement of the old identity. Never reuse a retired ID or alias.

## Validation

Each JSON line stores the ID, parent file ID or null, kind, locator and aliases. File locators are vault paths. Topic locators use normalized text with a digest for long or repeated labels. An amendment also carries the previous record fingerprint. The latest record for each ID gives its current destination. Use the CLI to append changes. Never sort or regenerate history.

The build runs a read-only check before Docusaurus. It verifies file and topic coverage, alias ownership, parentage, namespaces, catalog destinations and prior allocations. GitHub Actions compares the registry prefix against the pull request base or the previous push. Local checks use HEAD. A source scan cannot tell whether different teaching material under an unchanged name is a replacement. Review that distinction when editing.
