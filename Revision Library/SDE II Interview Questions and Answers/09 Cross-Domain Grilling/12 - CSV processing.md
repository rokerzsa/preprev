# CSV processing

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A 12 GB CSV must be aggregated by account with 1 GB of available memory. The caller may disconnect. Every valid row contributes once to a sum and count.

**Before aggregating** · Assume columns account, amount and memo. A quoted memo for A starts on one physical line and closes on the next. A second record for B has a valid quoted multiline memo but its amount reads “twelve”. A third quoted memo never closes before end of file. What may the worker count? Would ten million accounts at 128 bytes of state each fit?

> [!success]- Check record boundaries before advancing
> Let the parser finish the quoted field and count A once if its amount is valid. Record B as rejected under the file and logical record ID with a reason code. Exclude it from both sum and count. If the parser cannot recover the last boundary, stop at the last durable checkpoint, isolate the remainder and request corrected input. Keep effects and progress consistent on replay. Ten million entries need 1.28 GB before parser buffers, beyond the 1 GB limit. Partition by account or spill partial sums and counts.

## Turn 1 · Can you calculate means without loading the file?

> [!example]- Evidence and worked response
>
> **Evidence** · Track row count, partial sums and distinct accounts.
>
> **Decision** · Stream rows through a CSV parser, keep a sum and count per account and divide at the end. Averaging chunk means would misweight uneven chunk sizes.
>
> **Go deeper** · [PY-050](<../01 Languages and Frontend/02 Python/09 - Python NumPy and pandas.md#py-050>)

## Turn 2 · Distinct accounts exhaust memory. Does a generator fix that?

> [!example]- Evidence and worked response
>
> **Evidence** · Separate input buffering from retained aggregation state.
>
> **Decision** · A generator bounds input buffering. I would partition by account to disk or use an external aggregation store, limiting memory in each pass and handling skewed partitions separately.
>
> **Go deeper** · [PY-020](<../01 Languages and Frontend/02 Python/04 - Python Iteration and resource ownership.md#py-020>)

## Turn 3 · The HTTP client disconnects. How does it recover?

> [!example]- Evidence and worked response
>
> **Evidence** · Locate the durable submission and input reference.
>
> **Decision** · Persist a job referencing durable input before acknowledging it. Use a separate worker and a status lookup. An in-process callback alone cannot guarantee recovery after a restart.
>
> **Go deeper** · [FASTAPI-040](<../02 Backend and Persistence/07 FastAPI/07 - FastAPI Background work and streaming.md#fastapi-040>)

## Turn 4 · The worker crashes after writing chunk four. How do you resume?

> [!example]- Evidence and worked response
>
> **Evidence** · Check the input version, chunk identity and applied totals.
>
> **Decision** · Tie stable chunk IDs to the input file version and split at complete CSV record boundaries, including records with quoted newlines. Commit each chunk’s contribution with its marker in one transaction. Replay skips applied chunks. Compare a small run against a single-pass reference with unequal chunk sizes and quoted multiline rows.
>
> **Go deeper** · [KAFKA-023](<../04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-023>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Frontend lag](<13 - Frontend lag.md>)
