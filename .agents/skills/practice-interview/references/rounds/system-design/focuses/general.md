# General System Design

Select one row. Read its public note before preparing the exercise. Treat these probes as optional directions. Hold later measurements until the candidate makes a prediction. Adapt only what the source and their design support. For short sessions trace one boundary. For longer sessions test a recovery decision and its stop condition. If stalled, return to one user-visible action.

| Key | Topic | Tier 1 | Tier 2 | Tier 3 | Private check |
| --- | --- | --- | --- | --- | --- |
| G01 | Exclusive claims | Authority at expiry | Acknowledgement lost on retry | Partitioned writers and stale owners | A stale read cannot grant a second confirmation. |
| G02 | Redirection | Alias ownership | Load skew and revoke latency | Updates stop reaching a region | Define the disable deadline across every caching layer. |
| G03 | Feed | Display versus saved progress | Reconnect with a slow reader | Revocation during catch-up | Retention gaps require explicit recovery. |
| G04 | Search | Visibility authority | Out-of-order removal | Online rebuild and safe rollback | Check snippets and counts as well as records. |
