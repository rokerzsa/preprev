# RAG and vector databases · Parsing and chunking

[RAG and vector databases interview index](<00 - RAG and vector databases Interview Index.md>)

[Rank 2 · RAG-009](#rag-009) · [Rank 14 · RAG-010](#rag-010) · [Rank 22 · RAG-011](#rag-011) · [Rank 27 · RAG-012](#rag-012) · [Rank 37 · RAG-013](#rag-013) · [Rank 45 · RAG-014](#rag-014)

## RAG-009

A returns policy puts the main rule in prose and exceptions in a table. Where would you split the document?

*Rank 2 · Parsing and chunking · Design · Medium*

> [!success]- Interview answer
>
> I’d split on the structure that gives a policy its meaning. Keep a short rule and its exceptions together where possible. For a long table I’d create searchable rows with the section heading, column names and a link to the governing rule. At query time I’d expand a matched row to include that rule and any relevant footnote. I’d test both exception questions and ordinary cases to see if the extra context helps.

> [!example]- Reasoning and worked example
>
> A raw row reads “Personalized | No | Defects only”. On its own “No” could refer to refunds, exchanges or shipping. Serialize it as “Returns / Personalized items / Change of mind allowed = No / Exception = Defects only”. Keep the original row coordinates. A query about an engraved mug should surface both that row and the parent return window.

> [!question]- Interviewer follow-ups
>
> **Why not just use overlap?** Repeating nearby text can miss headers many rows away and duplicate evidence.
>
> **What if the table spans pages?** Reconstruct the header association and verify continuation rows against the original layout.
>
> **How would you grade the split?** Label the required rule and exception spans, then measure how often both reach the final context.

> [!hint]- Quick revision
>
> Split by meaning. Carry labels, preserve links and test exception coverage.
>
> **Search terms** · structure-aware chunking, table parsing, parent sections
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
>
> **After your attempt** · [Check which chunk can support the exception](<../../../AI Engineering/06 Retrieval/06.02 - AI Engineering - Contextual retrieval.md#keep-the-exception-with-its-rule>) · [AI 3.03](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#rag>)
>
> [Related question RAG-001](<01 - RAG and vector databases Pipeline and evidence.md#rag-001>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-010

How would you choose chunk size and overlap? What is the cost of increasing overlap from zero to 100 tokens?

*Rank 14 · Parsing and chunking · Compare · Medium*

> [!success]- Interview answer
>
> I’d start with headings and natural units, then cap oversized sections using the encoder’s tokenization. Smaller chunks can isolate a precise fact but lose its qualifications. Overlap repeats boundary text so adjacent facts may appear together. I’d vary size and overlap on a fixed set of questions and measure complete evidence coverage, duplicated context, indexing work and answer quality.

> [!example]- Reasoning and worked example
>
> For 2,000 tokens and a 500-token window, zero overlap produces four chunks. With 100 overlap, stride is 400. Start at offsets 0, 400, 800, 1,200 and 1,600, stopping once the last chunk reaches the end. Four full chunks and a final 400 tokens total 2,400 processed tokens, up 20%. Vector count rises from four to five, up 25%.

> [!question]- Interviewer follow-ups
>
> **Which boundary benefits?** A condition spanning offsets 480 through 520 fits entirely inside the second overlapping window.
>
> **Does overlap preserve distant exceptions?** No. Attach the governing section or follow a structural link.
>
> **What if repeated passages fill the prompt?** Merge overlapping source ranges within a version before packing.

> [!hint]- Quick revision
>
> Stride equals size minus overlap. Count both embedded tokens and stored vectors.
>
> **Search terms** · sliding window, chunk overlap, indexing cost
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
>
> [Related question RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-011

A scanned PDF is searchable, but amounts appear under the wrong column. How would you debug ingestion?

*Rank 22 · Parsing and chunking · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace a known wrong amount from the scanned page through the OCR output, table reconstruction, chunk text and final search result. Optical character recognition may read every digit correctly while the layout parser associates it with the wrong header. Compare bounding boxes and row and column assignments against the image. Fix the earliest incorrect representation and reprocess affected pages with a versioned parser.

> [!example]- Reasoning and worked example
>
> On page 4 a row has standard delivery at £5 and express at £12. OCR returns both values correctly. A merged heading shifts the exported headers one column right. Rebuild the header hierarchy, serialize each amount with its service label and compare the indexed row to the source. Searching for express should now find £12.
>
> For the same table in structured HTML, read the table cells and their associated headers directly. Resolve row and column spans, then assert that the exported express row still contains £12 before chunking. Reserve OCR for image-only content.

> [!question]- Interviewer follow-ups
>
> **Why not just raise OCR resolution?** That helps unreadable characters but cannot repair incorrect header associations downstream.
>
> **What about a continued table?** Carry verified column headers across the page break and retain each row’s source page.
>
> **What belongs in a regression test?** Compare labeled cell values and source coordinates, then ask an end-to-end question for each column.

> [!hint]- Quick revision
>
> Check pixels, recognized text, cell geometry, serialized row and retrieval in order.
>
> **Search terms** · OCR, layout extraction, merged cells, table reconstruction
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
>
> [Related question RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-012

When would you retrieve a small child chunk but show the model its parent section?

*Rank 27 · Parsing and chunking · Design · Medium*

> [!success]- Interview answer
>
> A short child passage can closely match a specific phrase while leaving out the scope or conditions that make the phrase meaningful. I’d index the child with a versioned parent reference, rank children, then fetch the smallest permitted parent section that supplies the missing context. Group sibling hits and expand once per parent. Keep the child’s exact location for the citation.

> [!example]- Reasoning and worked example
>
> A travel guide contains “Up to £75 per night” in both domestic and international tables. A hit in one row lacks the header “Domestic trainees only”. Fetch that header, the row and its footnote together. For an international traveler, reject the domestic limit and look for the correct section.
>
> Store child rows `(c14, travel/v3/domestic, line 14, £75 limit)` and `(c15, travel/v3/domestic, line 15, receipt footnote)`. The section store maps `travel/v3/domestic` to lines 12–15, including the trainee heading. After filtering both hits for tenant A and the reader’s permissions, group by tenant, permitted scope and versioned parent key. Resolve that single key and recheck access to the full section before packing it once. Preserve c14 and c15 for the two citations. A v2 hit cannot join that group. Withhold a restricted parent even if a child was visible.

> [!question]- Interviewer follow-ups
>
> **Why not embed only the whole guide?** Multiple unrelated topics can dilute a precise match and increase prompt cost.
>
> **What if the parent mixes access levels?** Expand only authorized spans or omit the expansion entirely.
>
> **How do you measure benefit?** Compare correct interpretation of scoped rules against extra tokens and retrieval latency.

> [!hint]- Quick revision
>
> Match a precise child, expand only the context needed to interpret it.
>
> **Search terms** · parent-child retrieval, sibling deduplication, contextual expansion
>
> [Reference](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
>
> [Related question RAG-009](<02 - RAG and vector databases Parsing and chunking.md#rag-009>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-013

What fields would you store with a chunk so that you can reproduce an answer six months later?

*Rank 37 · Parsing and chunking · Trace · Medium*

> [!success]- Interview answer
>
> I’d store the tenant, document ID, immutable revision, chunk ID, original location, content digest, language and effective dates. Record the parser, chunking configuration, embedding model and index generation. Keep a reference to current permission policy. For an answer I also need a separate trace of selected evidence in order, the prompt template, model configuration and retrieval settings. I’d distinguish reconstructing the evidence from reproducing identical generated words.

> [!example]- Reasoning and worked example
>
> A reviewer opens a citation six months later. The live handbook has moved from page 6 to page 9. Resolve the recorded revision and row, verify its digest and show the exact permitted evidence used. If retention rules removed the snapshot, report that limitation. A digest cannot recover the text.

> [!question]- Interviewer follow-ups
>
> **Why separate the answer trace?** The same chunk can appear in many requests with different neighbors and instructions.
>
> **Can I rely on chunk ordinal alone?** A new parser can move boundaries. Include revision and pipeline identity.
>
> **Should historical permissions grant access today?** No. Recheck current authorization before showing retained material.

> [!hint]- Quick revision
>
> Record source identity, transformation history and request choices. Respect retention.
>
> **Search terms** · lineage, reproducibility, revision, evidence trace
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html)
>
> [Related question RAG-004](<01 - RAG and vector databases Pipeline and evidence.md#rag-004>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)

## RAG-014

How would you index a code repository so a search for a method finds its definition and callers?

*Rank 45 · Parsing and chunking · Design · Medium*

> [!success]- Interview answer
>
> I’d parse files by language and index definitions at symbol boundaries with repository, commit, path, line range and fully qualified signature. Use a language-aware resolver for references and a reverse index from callee to call sites. Keep lexical search for identifiers and dense search for descriptions. Retrieve definitions and callers from the same accessible revision and distinguish resolved references from possible textual matches.

> [!example]- Reasoning and worked example
>
> A Java service has refund(Order) and refund(String). An identifier search returns both. Resolve the call refund(order) using the static argument type and imports. Return the Order overload with its caller’s line and commit. If the receiver is an interface, show the resolved interface method and label possible runtime implementations separately.

> [!question]- Interviewer follow-ups
>
> **What about reflection?** Static resolution may miss dynamically selected calls. Flag uncertainty and consult runtime traces where available.
>
> **How do you handle a rename?** Reindex affected symbols and dependent references, retiring obsolete locations at publication.
>
> **Why keep semantic search?** A query like “reverse a charge” can lead to refund even when the user does not know the method name.

> [!hint]- Quick revision
>
> Find the symbol, resolve the signature, follow reverse references and pin the commit.
>
> **Search terms** · code retrieval, symbol index, overload resolution, call graph
>
> [Reference](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/)
>
> [Related question RAG-013](<02 - RAG and vector databases Parsing and chunking.md#rag-013>) · [Return to ranked index](<00 - RAG and vector databases Interview Index.md>)
