# TypeScript coverage and prompt review

[Ranked prompts and evidence](<SDE II TypeScript - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Boundaries and overlap decisions

TypeScript owns static assignability, inference, generics, unions, type construction, compiler contracts and the boundary between erased declarations and runtime validation. JavaScript owns runtime evaluation, scheduling and browser APIs. React owns props and component state in a React-specific lifecycle. API payload validation belongs here only as a type-trust boundary; service behavior and transport semantics stay with HTTP and backend banks.

- Keep the `any`/`unknown`/`never` comparison separate from validating JSON, and keep `as` assertions separate from `.d.ts` declarations. All teach that static types do not establish runtime truth.
- Keep `keyof`/indexed access, generic `get`/`pluck` and correlated setter/event arguments distinct: they test reading, collection mapping and preserving a key/value relationship.
- Keep discriminated state unions, `Result<T,E>` mapping and exhaustive switches distinct: model valid states, transform a result and enforce completeness.
- Keep conditional distribution, `Exclude`, mapped utilities, template literal types, and `keyof` on a union as separate transformations with concrete use cases.
- Keep compiler flags that affect soundness distinct from module import erasure, enum emission and function variance.
- Exclude React hooks, JSX props, JavaScript event-loop traces, package manager details and advanced type-level puzzles that do not pay for themselves at SDE II depth.

## Verification strategy

Use TypeScript 5.9 with a temporary strict configuration that enables `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. Compile runnable examples and expected type failures with `@ts-expect-error`; include runtime assertions for validation boundaries. Report any compiler version or example that cannot be executed. Keep examples small enough to explain aloud. Verify all question IDs, ranking, prompt-preview hashes and links through the shared offline practice checker.

## Verification map

| ID | Rank | Topic | Required demonstration or challenge |
| --- | ---: | --- | --- |
| [TS-005](<SDE II TypeScript - Ranked Questions.md#ts-005>) | 1 | Safety and assignability | Top and bottom types, escape from checking, narrowing predicates and runtime checks. |
| [TS-011](<SDE II TypeScript - Ranked Questions.md#ts-011>) | 2 | Safety and assignability | Interfaces and aliases overlap for object shapes; unions need aliases; extension and declaration merging affect API evolution and augmentation. |
| [TS-022](<SDE II TypeScript - Ranked Questions.md#ts-022>) | 3 | Unions and narrowing | Encode valid states, narrow by a literal tag and exhaustively handle variants. |
| [TS-003](<SDE II TypeScript - Ranked Questions.md#ts-003>) | 4 | Runtime boundaries and validation | Types erase, assertions add no runtime guard, unknown input and trusted narrowing. |
| [TS-007](<SDE II TypeScript - Ranked Questions.md#ts-007>) | 5 | Generics and relationships | Generic key constraint, keyof and indexed access relationship. |
| [TS-001](<SDE II TypeScript - Ranked Questions.md#ts-001>) | 6 | Inference and API design | Contextual inference, readonly literal types, satisfies validation without replacing inferred type. |
| [TS-009](<SDE II TypeScript - Ranked Questions.md#ts-009>) | 7 | Generics and relationships | Correlated key and indexed value generic, assignment soundness. |
| [TS-015](<SDE II TypeScript - Ranked Questions.md#ts-015>) | 8 | Safety and assignability | Freshness checks, assignability and exact-type misconception. |
| [TS-031](<SDE II TypeScript - Ranked Questions.md#ts-031>) | 9 | Safety and assignability | Presence versus value, compiler option and assignment semantics. |
| [TS-025](<SDE II TypeScript - Ranked Questions.md#ts-025>) | 10 | Unions and narrowing | Runtime predicates, safe narrowing, external validation and unsound assertions. |
| [TS-004](<SDE II TypeScript - Ranked Questions.md#ts-004>) | 11 | Inference and API design | Unions, overloads, generics and inference; choose by observable relation. |
| [TS-002](<SDE II TypeScript - Ranked Questions.md#ts-002>) | 12 | Generics and relationships | Inference, explicit type arguments and constraints as requirements. |
| [TS-012](<SDE II TypeScript - Ranked Questions.md#ts-012>) | 13 | Type construction and transformations | Conditional utility types, async return type and overload inference behavior. |
| [TS-008](<SDE II TypeScript - Ranked Questions.md#ts-008>) | 14 | Type construction and transformations | Mapped utilities, optionality, shallow readonly and validation semantics. |
| [TS-045](<SDE II TypeScript - Ranked Questions.md#ts-045>) | 15 | Type construction and transformations | Readonly is compile-time and shallow, runtime freeze, recursive mapped types and cost. |
| [TS-010](<SDE II TypeScript - Ranked Questions.md#ts-010>) | 16 | Unions and narrowing | Bottom type and exhaustive checking. |
| [TS-013](<SDE II TypeScript - Ranked Questions.md#ts-013>) | 17 | Generics and relationships | T, K extends keyof T and T[K]. |
| [TS-017](<SDE II TypeScript - Ranked Questions.md#ts-017>) | 18 | Type construction and transformations | Property-name unions and indexed access. |
| [TS-024](<SDE II TypeScript - Ranked Questions.md#ts-024>) | 19 | Unions and narrowing | Built-in control-flow narrowing and runtime operator boundaries. |
| [TS-006](<SDE II TypeScript - Ranked Questions.md#ts-006>) | 20 | Generics and relationships | Constraints promise readable members, but callers may provide narrower object types. Return copy. |
| [TS-032](<SDE II TypeScript - Ranked Questions.md#ts-032>) | 21 | Generics and relationships | Correlated unions, tuple rest parameters and generic indexed access. |
| [TS-034](<SDE II TypeScript - Ranked Questions.md#ts-034>) | 22 | Compiler configuration and debugging | Strict flags, contextual typing, package declarations and reproducible tsconfig. |
| [TS-018](<SDE II TypeScript - Ranked Questions.md#ts-018>) | 23 | Type construction and transformations | Record, optional vs complete mapping and satisfies. |
| [TS-023](<SDE II TypeScript - Ranked Questions.md#ts-023>) | 24 | Inference and API design | Relational generic signature and overloaded implementation limits. |
| [TS-026](<SDE II TypeScript - Ranked Questions.md#ts-026>) | 25 | Inference and API design | Contextual inference and widening. |
| [TS-033](<SDE II TypeScript - Ranked Questions.md#ts-033>) | 26 | Unions and narrowing | Discriminated union, map signature and preservation of error type. |
| [TS-035](<SDE II TypeScript - Ranked Questions.md#ts-035>) | 27 | Runtime boundaries and validation | Declarations describe external runtime APIs but do not implement or validate them; test and inspect the actual library contract. |
| [TS-036](<SDE II TypeScript - Ranked Questions.md#ts-036>) | 28 | Safety and assignability | Type domain distinctions and index signature promises. |
| [TS-037](<SDE II TypeScript - Ranked Questions.md#ts-037>) | 29 | Generics and relationships | Default type args and inference precedence. |
| [TS-038](<SDE II TypeScript - Ranked Questions.md#ts-038>) | 30 | Type construction and transformations | infer and naked type parameter distribution. |
| [TS-039](<SDE II TypeScript - Ranked Questions.md#ts-039>) | 31 | Async and function contracts | Aliasing, mutation, control flow and snapshot destructuring. |
| [TS-040](<SDE II TypeScript - Ranked Questions.md#ts-040>) | 32 | Generics and relationships | Input contravariance, output covariance and strictFunctionTypes. |
| [TS-041](<SDE II TypeScript - Ranked Questions.md#ts-041>) | 33 | Type construction and transformations | Set-like intuition, object composition and conflicting property types. |
| [TS-042](<SDE II TypeScript - Ranked Questions.md#ts-042>) | 34 | Compiler configuration and debugging | Erasure and emitted runtime privacy differences. |
| [TS-043](<SDE II TypeScript - Ranked Questions.md#ts-043>) | 35 | Generics and relationships | Index signature read may be undefined; preserve the runtime absence check. |
| [TS-044](<SDE II TypeScript - Ranked Questions.md#ts-044>) | 36 | Safety and assignability | Branding creates nominal-like distinctions over structural types; assertions do not validate external data and brands erase at runtime. |
| [TS-046](<SDE II TypeScript - Ranked Questions.md#ts-046>) | 37 | Inference and API design | Runtime emission and type-only union trade-offs. |
| [TS-047](<SDE II TypeScript - Ranked Questions.md#ts-047>) | 38 | Compiler configuration and debugging | Type erasure and module syntax. |
| [TS-048](<SDE II TypeScript - Ranked Questions.md#ts-048>) | 39 | Unions and narrowing | Control-flow narrowing and overlapping members. |
| [TS-049](<SDE II TypeScript - Ranked Questions.md#ts-049>) | 40 | Runtime boundaries and validation | Trust boundary and runtime schema. |
| [TS-050](<SDE II TypeScript - Ranked Questions.md#ts-050>) | 41 | Safety and assignability | unknown catch, instanceof and robust stringification. |
| [TS-014](<SDE II TypeScript - Ranked Questions.md#ts-014>) | 42 | Type construction and transformations | Mapped types, Pick/Omit and key constraints. |
| [TS-016](<SDE II TypeScript - Ranked Questions.md#ts-016>) | 43 | Type construction and transformations | Distributive conditional types and open primitive types. |
| [TS-019](<SDE II TypeScript - Ranked Questions.md#ts-019>) | 44 | Generics and relationships | Inference source control and version context. |
| [TS-020](<SDE II TypeScript - Ranked Questions.md#ts-020>) | 45 | Type construction and transformations | Compile-time string composition and untrusted runtime strings. |
| [TS-021](<SDE II TypeScript - Ranked Questions.md#ts-021>) | 46 | Async and function contracts | Async contract and promise unwrapping. |
| [TS-027](<SDE II TypeScript - Ranked Questions.md#ts-027>) | 47 | Inference and API design | Aliasing and mutable property narrowing caveat. |
| [TS-028](<SDE II TypeScript - Ranked Questions.md#ts-028>) | 48 | Compiler configuration and debugging | Type-level negative tests and unused directive errors. |
| [TS-029](<SDE II TypeScript - Ranked Questions.md#ts-029>) | 49 | Compiler configuration and debugging | Module augmentation adds public declarations; verify the dependency's actual export, version stability, and that no runtime field is assumed. |
| [TS-030](<SDE II TypeScript - Ranked Questions.md#ts-030>) | 50 | Type construction and transformations | keyof a union exposes keys safe on every member; a distributive conditional distributes over union constituents; property access still requires narrowing. |

## Candidate topic balance

- **Safety and assignability**: 7 questions.
- **Unions and narrowing**: 6 questions.
- **Generics and relationships**: 10 questions.
- **Type construction and transformations**: 11 questions.
- **Inference and API design**: 6 questions.
- **Runtime boundaries and validation**: 3 questions.
- **Async and function contracts**: 2 questions.
- **Compiler configuration and debugging**: 5 questions.

