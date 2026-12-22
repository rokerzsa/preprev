# 06 Spring Boot · review of bafbd61

Starting with a proxy bypass makes the distinction between repository and service transactions concrete. Ranks 7, 10 and 21 then cover rollback rules, propagation and shared rollback-only status. The manual link from SPRING-024 to SPRING-023 resolves to the intended validated POST method. Dedicated questions distinguish the authentication chain from object permissions and cache identity.

## Findings

### Low · The failed partner request can itself have succeeded

[SPRING-049 · rank 45 · line 51](<../../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/08 - Spring Boot Scheduling and lifecycle.md#spring-049>)

The writer example counts the previous 36 calls. If the 37th call times out after acceptance, 37 effects may exist at the provider when the database rolls back. Include a lost-reply trace at record 237 and require the same stable deduplication key for this uncertain operation as well as for the earlier confirmed calls.

## Verification and limits

Surveyed 50 prompts and response openings. Inspected selected transaction, validation, cache, resource-server, MVC and restart follow-ups. All 12 selected integration tests passed with mvn -q -o -f maintenance/sde-spring/pom.xml test. The configuration warnings came from invalid-input tests. The harness does not exercise delivery to an external partner or a live cluster.
