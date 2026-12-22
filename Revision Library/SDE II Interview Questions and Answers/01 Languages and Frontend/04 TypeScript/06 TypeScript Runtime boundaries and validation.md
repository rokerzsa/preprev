# TypeScript · Runtime boundaries and validation

[TypeScript interview index](<00 - TypeScript Interview Index.md>) · [Rank 4 · TS-003](#ts-003) · [Rank 27 · TS-035](#ts-035) · [Rank 40 · TS-049](#ts-049)

[Rank 4 · TS-003](#ts-003) · [Rank 27 · TS-035](#ts-035) · [Rank 40 · TS-049](#ts-049)

## TS-003

A function accepts `User` and receives unchecked JSON. Why does TypeScript accept it after `as User`, and how would you validate the payload before using it?

*Rank 4 · Runtime boundaries and validation · Debug · Medium*

> [!success]- Interview answer
>
> TypeScript types are erased before JavaScript runs. An assertion changes what the compiler assumes but adds no check to the value. JSON is untrusted input, so I would hold it as unknown, check the required properties and their runtime types, and narrow it with a tested predicate or schema parser. The parser should also decide what to do with extra, missing and malformed fields rather than silently trusting the API.

> [!example]- Reasoning and worked example
>
> **Compare a cast with a parser.** The assertion claims a name exists even when the JSON omits it. The predicate checks the fields before reading them.
>
> ~~~ts
> type User = {id: string; name: string};
> const raw: unknown = JSON.parse('{"id":"u-7"}');
> const asserted = raw as User;
> function isUser(value: unknown): value is User {
>   return typeof value === "object" && value !== null &&
>     "id" in value && typeof value.id === "string" &&
>     "name" in value && typeof value.name === "string";
> }
> console.log(asserted.name);
> console.log(isUser(raw));
> ~~~
>
> **Expected:** `undefined`, `false`. The first output demonstrates that a compile-time assertion did not create the missing property. The predicate refuses the malformed object.

> [!question]- Interviewer follow-ups
>
> **Why use unknown instead of any?** Unknown forces the code to establish facts before property access. Any lets invalid operations pass unchecked.
>
> **Can a TypeScript interface validate a response?** No. Interfaces disappear from emitted JavaScript. Use runtime checks or a schema library.
>
> **Should the parser keep unknown fields?** That depends on the API contract. For a consumer, projecting validated fields is safer; for forward-compatible protocols, extra fields may be intentionally ignored.

> [!hint]- Quick revision
>
> Assertion changes the compiler's belief. Parser checks the value. Keep external data unknown until it is validated.
>
> **Search terms** · type erasure, assertion, JSON, unknown, runtime schema, trust boundary
>
> [TypeScript everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> [Related question TS-025](<02 TypeScript Unions and narrowing.md#ts-025>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-035

A JavaScript dependency has no declaration file. What can a `.d.ts` file describe, and how could an incorrect declaration make a runtime bug harder to find? How would you verify the contract?

*Rank 27 · Runtime boundaries and validation · Explain · Medium*

> [!success]- Interview answer
>
> A declaration file describes the types of runtime exports so TypeScript can check calls and provide editor information. It contains no implementation and cannot prove what the JavaScript actually does. A declaration that claims a function always returns a number can hide a string, undefined or thrown error from the checker. I would compare declarations with the library source or docs, add a narrow wrapper if needed, and write an integration test against the real package.

> [!example]- Reasoning and worked example
>
> **A declaration can make a mock look safe without changing the dependency.** The runtime substitute below demonstrates the documented call shape.
>
> ~~~ts
> declare const thirdParty: {parse(text: string): number};
> if (false) console.log(thirdParty.parse("input"));
> type LegacyApi = {parse(text: string): number};
> const local: LegacyApi = {parse: text => text.length};
> console.log(local.parse("abc"));
> ~~~
>
> **Expected:** `3`. The declaration supplies a compile-time shape only. The false branch is not executed because no runtime library was loaded; a real integration test must exercise the actual package.

> [!question]- Interviewer follow-ups
>
> **What belongs in a declaration?** Exported functions, values, classes and their public contracts. It should match the runtime package's actual module format and behavior.
>
> **Would skipLibCheck protect the application from a wrong declaration?** No. It may skip checking declaration files, but consumers still trust their declared signatures.
>
> **How would you contain an uncertain third-party API?** Wrap it behind a small interface and validate or normalize the values at the boundary.

> [!hint]- Quick revision
>
> Declaration describes, it does not implement. Incorrect declaration can create false confidence. Verify against real runtime behavior.
>
> **Search terms** · declaration file, ambient type, JavaScript library, type erasure, integration test
>
> [TypeScript declaration files](https://www.typescriptlang.org/docs/handbook/2/type-declarations.html)
>
> [Related question TS-003](<06 TypeScript Runtime boundaries and validation.md#ts-003>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-049

Model a successful and failed API result with typed error codes. How would you keep external data validation separate from the compile-time union?

*Rank 40 · Runtime boundaries and validation · Design · Hard*

> [!success]- Interview answer
>
> I model a result as a discriminated union so success requires data and failure requires an error. Error codes can be a finite literal union that callers switch on exhaustively. This gives trusted application code a precise contract, but the union is not a decoder. A network response stays unknown until a parser checks its tag, data shape and code. I keep parsing at the boundary and return the typed result only after validation succeeds.

> [!example]- Reasoning and worked example
>
> **Represent the application result and parse an untrusted failure separately.**
>
> ~~~ts
> type User = {id: string};
> type ApiError = {code: "NOT_FOUND" | "UNAVAILABLE"; message: string};
> type Result<T> = {ok: true; data: T} | {ok: false; error: ApiError};
> function parseFailure(input: unknown): Result<User> | undefined {
>   if (typeof input !== "object" || input === null) return undefined;
>   const value = input as Record<string, unknown>;
>   if (value.ok !== false || typeof value.error !== "object" || value.error === null) return undefined;
>   const error = value.error as Record<string, unknown>;
>   if ((error.code !== "NOT_FOUND" && error.code !== "UNAVAILABLE") ||
>       typeof error.message !== "string") return undefined;
>   return {ok: false, error: {code: error.code, message: error.message}};
> }
> const result = parseFailure({ok: false, error: {code: "NOT_FOUND", message: "missing"}});
> console.log(result?.ok, result?.ok === false ? result.error.code : "invalid");
> ~~~
>
> **Expected:** `false NOT_FOUND`. The parser inspects unknown input, then constructs the typed failure branch. A malformed response returns undefined rather than being asserted into Result<User>.

> [!question]- Interviewer follow-ups
>
> **Why not use exceptions for every API failure?** A result union makes expected domain outcomes visible in the signature. Exceptions can remain for unexpected infrastructure or programming failures.
>
> **How do you add a new error code safely?** Keep the code as a literal union and use exhaustive handling in callers that need a distinct action.
>
> **Can the server trust this client-side type?** No. The server validates its own request body because client TypeScript types are not present at runtime.

> [!hint]- Quick revision
>
> Union models trusted result states. Unknown enters the parser. Construct the typed result only after its tag and payload are checked.
>
> **Search terms** · Result union, typed error code, unknown, decoder, API validation
>
> [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
>
> [Related question TS-025](<02 TypeScript Unions and narrowing.md#ts-025>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
