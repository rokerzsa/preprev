# Employee search

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A directory has tenant-scoped employees, duplicate display names and a paginated API. The user types ca then cat.

## Turn 1 · Which search state belongs in the URL?

> [!example]- Evidence and worked response
>
> **Evidence** · Separate draft text from applied filters and page.
>
> **Decision** · Keep draft typing local. Share applied non-sensitive filters and page where permitted. Reset pagination when the applied query changes.
>
> **Go deeper** · [REACT-016](<../01 Languages and Frontend/05 React/03 - React State ownership and distribution.md#react-016>)

## Turn 2 · The ca response arrives last. What wins?

> [!example]- Evidence and worked response
>
> **Evidence** · Log request sequence and rendered query.
>
> **Decision** · Change the active search identity as soon as the applied query changes. Only the current cat request can update results, errors or loading state. If I also debounce requests, I invalidate the prior search before the timer fires.
>
> **Go deeper** · [REACT-023](<../01 Languages and Frontend/05 React/04 - React Requests and server state.md#react-023>)

## Turn 3 · One row has no identifier. Trust the declared type?

> [!example]- Evidence and worked response
>
> **Evidence** · Validate the payload and record the invalid field path.
>
> **Decision** · Validate unknown JSON at the boundary and show a controlled data error. A type assertion cannot create a missing employee ID.
>
> **Go deeper** · [TS-003](<../01 Languages and Frontend/04 TypeScript/06 TypeScript Runtime boundaries and validation.md#ts-003>)

## Turn 4 · Two Alex records disappear after deduplication. What identifies an employee?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare tenant and employee ID with the equality fields.
>
> **Decision** · I would use a stable tenant and employee ID pair for equality and UI keys. Distinct IDs sharing a display name must survive, while the same record repeated across pages collapses.
>
> **Go deeper** · [JAVA-003](<../01 Languages and Frontend/01 Core Java/01 - Java Collections and Hashing.md#java-003>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Event volume](<05 - Event volume.md>)
