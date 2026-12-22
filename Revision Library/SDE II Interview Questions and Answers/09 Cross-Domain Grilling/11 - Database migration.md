# Database migration

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A legacy status string is being replaced with a structured status. Old writers remain for a week and the new representation can express extra states.

## Turn 1 · Can we rename the column tonight?

> [!example]- Evidence and worked response
>
> **Evidence** · Inventory old readers and writers and their rollback needs.
>
> **Decision** · Add the new field alongside the legacy one. Continue writing a compatible representation and delay irreversible new states until old consumers retire.
>
> **Go deeper** · [DEVOPS-032](<../06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>)

## Turn 2 · A backfill races with live writes. How do you avoid clobbering them?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the row version at read and update.
>
> **Decision** · Update only rows still at the expected version, handle conflicts by rereading and reconcile old-writer changes again before switching reads.
>
> **Go deeper** · [PROJECT-046](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/06 - Project Deep Dive and Resume Defence Resume evidence.md#project-046>)

## Turn 3 · New readers report mismatches. Roll back data?

> [!example]- Evidence and worked response
>
> **Evidence** · Determine which field remains authoritative and whether mappings are reversible.
>
> **Decision** · While the old field remains complete I would switch reads back, pause expansion and reconcile differences. I would avoid a blanket restore over newer writes.
>
> **Go deeper** · [PROJECT-037](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-037>)

## Turn 4 · One monthly importer has been idle all week. Can you drop the field?

> [!example]- Evidence and worked response
>
> **Evidence** · Check the owner inventory and a full usage cycle.
>
> **Decision** · I would obtain an explicit compatibility test or observe that importer through its scheduled run. Remove the legacy field in a separate reviewed release after rollback dependencies expire.
>
> **Go deeper** · [PROJECT-044](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/06 - Project Deep Dive and Resume Defence Resume evidence.md#project-044>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [CSV processing](<12 - CSV processing.md>)
