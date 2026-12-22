# Resume verification

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A fictional candidate claims exports went from 30 seconds to two. A staging replay had 200 requests, 36 old deadline failures and 200 new acknowledgements within two seconds.

## Turn 1 · What did you personally implement?

> [!example]- Evidence and worked response
>
> **Evidence** · Separate proposal, code and operation from the worker owner.
>
> **Decision** · I built submission and status and wrote retry tests. My teammate owned file generation. I would identify the contract we agreed on and the review that verified it.
>
> **Go deeper** · [PROJECT-002](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/01 - Project Deep Dive and Resume Defence Story and scope.md#project-002>)

## Turn 2 · What percentage improved?

> [!example]- Evidence and worked response
>
> **Evidence** · Name the denominator and the two clocks.
>
> **Decision** · 36 of 200 is an 18% original timeout share. All new acknowledgements met the observed bound. A gateway deadline and job receipt do not measure export completion.
>
> **Go deeper** · [PROJECT-009](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>)

## Turn 3 · Can you show one test you wrote?

> [!example]- Evidence and worked response
>
> **Evidence** · Locate the durable write and lost response.
>
> **Decision** · I would drop the response after commit, repeat with the same scoped request key and verify one job and the same returned ID. Changed input should conflict.
>
> **Go deeper** · [PROJECT-034](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-034>)

## Turn 4 · Rewrite the bullet and tell me what remains unknown.

> [!example]- Evidence and worked response
>
> **Evidence** · Check each verb and number against the stated evidence.
>
> **Decision** · I built export APIs that returned IDs within two seconds for all 200 staging requests. I lack production completion and download measurements and would track those separately.
>
> **Go deeper** · [PROJECT-049](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/06 - Project Deep Dive and Resume Defence Resume evidence.md#project-049>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Incident ownership](<21 - Incident ownership.md>)
