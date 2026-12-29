# TypeScript · Compiler configuration and debugging

[TypeScript interview index](<00 - TypeScript Interview Index.md>)

[Rank 22 · TS-034](#ts-034) · [Rank 34 · TS-042](#ts-042) · [Rank 38 · TS-047](#ts-047) · [Rank 48 · TS-028](#ts-028) · [Rank 49 · TS-029](#ts-029)

## TS-034

The compiler reports an implicit `any` callback parameter in one build but not another. What compiler options and declaration files affect this, and how would you make the project’s contract explicit?

*Rank 22 · Compiler configuration and debugging · Debug · Medium*

> [!success]- Interview answer
>
> The `noImplicitAny` option reports parameters that implicitly get type `any` when no type can be inferred. The `strict` option enables it along with other strict checks, but an inherited tsconfig or command-line override can change the effective options. Declaration files also determine callback context: if a library types a parameter as any or leaves its API untyped, the callback may lose useful inference. I would inspect the effective config, package declarations and exact compiler version, then annotate or repair the boundary rather than disabling strict checks.

> [!example]- Reasoning and worked example
>
> **A typed API supplies context to an inline handler.** A standalone callback has no parameter contract.
>
> ~~~ts
> type AppEvent = {id: string};
> type Handler = (event: AppEvent) => void;
> function attach(handler: Handler): void { handler({id: "evt-7"}); }
> attach(event => console.log(event.id));
> function untyped() {
>   // @ts-expect-error noImplicitAny catches an untyped parameter
>   const handler = (event) => console.log(event.id);
>   return handler;
> }
> ~~~
>
> **Expected:** `evt-7`. Attach provides contextual typing for the inline parameter. The standalone callback has no expected shape and fails with strict noImplicitAny.

> [!question]- Interviewer follow-ups
>
> **Would skipLibCheck fix this?** It skips checking declaration files themselves. It does not make a wrong declaration correct or give the application a useful callback type.
>
> **How do you compare two builds?** Use the same locked compiler version, inspect tsconfig inheritance, and run tsc --showConfig to see the effective settings.
>
> **When is a local annotation better than changing a package?** When the callback boundary is local and the type is unambiguous. For a shared library contract, fix or wrap the declaration centrally.

> [!hint]- Quick revision
>
> Check noImplicitAny, config inheritance, compiler version and declaration context. Restore the missing contract at its source.
>
> **Search terms** · noImplicitAny, strict, tsconfig, declaration file, showConfig, contextual typing
>
> [TypeScript compiler options](https://www.typescriptlang.org/tsconfig/)
>
> [Related question TS-026](<04 TypeScript Inference and API design.md#ts-026>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-042

What does TypeScript’s `private` modifier enforce, and how does it differ from JavaScript `#private` fields at runtime? What can structural compatibility observe?

*Rank 34 · Compiler configuration and debugging · Trace · Medium*

> [!success]- Interview answer
>
> TypeScript private is primarily enforced by the checker and is generally emitted as a normally named JavaScript property. JavaScript #private fields have runtime brand checks and cannot be reached through ordinary property access or reflection by spelling the name. TypeScript also treats private and protected members as compatibility constraints tied to their declaring class. I would choose #private when runtime encapsulation matters and explain the target or downlevel emit assumptions.

> [!example]- Reasoning and worked example
>
> **Inspect the runtime objects without bypassing the checker with a cast.**
>
> ~~~ts
> class Soft {
>   private secret = 7;
>   read() { return this.secret; }
> }
> class Hard {
>   #secret = 8;
>   read() { return this.#secret; }
> }
> const soft = new Soft();
> const hard = new Hard();
> console.log(soft.read(), Reflect.get(soft, "secret"));
> console.log(hard.read(), Reflect.has(hard, "#secret"));
> ~~~
>
> **Expected:** `7 7`, `8 false`. The TypeScript-private property exists under its ordinary key at runtime. The #private slot is not an ordinary property named #secret.

> [!question]- Interviewer follow-ups
>
> **Can two classes with private fields be structurally interchangeable?** Private or protected members must originate from the same class declaration for compatibility, so matching public fields alone is not enough.
>
> **Can JavaScript callers bypass TypeScript private?** They can access the emitted ordinary property if they know its name. The keyword alone is not a runtime security boundary.
>
> **Can #private be downleveled?** The compiler can emit helper machinery for older targets, but runtime behavior and bundle output depend on target and compiler settings.

> [!hint]- Quick revision
>
> private checks TypeScript access. #private enforces runtime brand access. Both can affect compatibility, but only #private hides the slot.
>
> **Search terms** · TypeScript private, JavaScript private field, hash private, structural compatibility
>
> [TypeScript classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
>
> [Related question TS-047](<08 TypeScript Compiler configuration and debugging.md#ts-047>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-047

How do `import type` and `export type` differ from normal imports when the project emits JavaScript? Why can type-only imports prevent runtime cycles?

*Rank 38 · Compiler configuration and debugging · Debug · Medium*

> [!success]- Interview answer
>
> Import type and export type explicitly mark references that are used only by the type checker. They are erased from emitted JavaScript, so they do not load a runtime module or create a runtime dependency edge. A normal import may remain because the value is used at runtime, depending on compiler options and module syntax. Type-only imports can remove a cycle that existed solely because modules needed each other's declarations, but they do not solve a real runtime cycle.

> [!example]- Reasoning and worked example
>
> **Keep a shared contract in the type graph only.** Save the two files side by side and run `tsc --strict --module nodenext --verbatimModuleSyntax consumer.mts`. Open the emitted consumer.mjs before running it.
>
> ~~~ts
> // contracts.mts
> export type User = {id: string};
> console.log("contracts loaded");
>
> // consumer.mts
> import type {User} from "./contracts.mjs";
> export type {User} from "./contracts.mjs";
> function label(user: User): string { return "user:" + user.id; }
> console.log(label({id: "u-7"}));
> ~~~
>
> **Expected:** `user:u-7`. The emitted consumer contains no import of contracts.mjs, so its top-level message never prints when running the consumer alone.

> [!question]- Interviewer follow-ups
>
> **Can I use an imported type as a runtime value?** No. A type-only import is erased, so it cannot be passed to a function or used with instanceof.
>
> **Do type-only imports remove every circular dependency?** No. If either side needs the other module's runtime values, a runtime cycle remains.
>
> **What compiler option affects module syntax?** verbatimModuleSyntax and related module settings make the distinction explicit and align output with the selected module system.

> [!hint]- Quick revision
>
> import type is a type edge. Normal value import may load at runtime. Type-only syntax cannot provide a runtime constructor.
>
> **Search terms** · import type, export type, type erasure, module graph, circular dependency
>
> [TypeScript modules](https://www.typescriptlang.org/docs/handbook/2/modules.html)
>
> [Related question TS-042](<08 TypeScript Compiler configuration and debugging.md#ts-042>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-028

How can `@ts-expect-error` test that an invalid call stays invalid? Why is it better than leaving a broad cast in the test?

*Rank 48 · Compiler configuration and debugging · Code · Medium*

> [!success]- Interview answer
>
> Expect-error applies to the next line and requires the compiler to find an error there. If a later refactor makes the call valid, the directive itself becomes an unused-directive error. This makes it a useful negative type test. A broad cast only suppresses checking and can silently hide a regression. I keep the invalid case small and explain which contract is expected to reject it.

> [!example]- Reasoning and worked example
>
> **Keep a rejected call in the compile test.** The expected diagnostic makes the test fail if the API widens too far.
>
> ~~~ts
> function setRetries(count: number): void { console.log(count); }
> setRetries(3);
> function invalidRetry() {
>   // @ts-expect-error retries must remain numeric
>   setRetries("three");
> }
> ~~~
>
> **Expected:** `3`. TypeScript verifies that the invalid call is still rejected. If count were changed to string | number, the directive would be unused and compilation would fail.

> [!question]- Interviewer follow-ups
>
> **How is this different from ts-ignore?** Ignore suppresses a line whether or not it has an error. Expect-error requires a diagnostic.
>
> **Can the directive assert a specific error code?** No. It checks that an error exists on the line, not its exact reason. Keep tests focused and inspect compiler output.
>
> **Can runtime behavior be tested here?** The type error is compile-time only. Pair it with ordinary runtime tests for values and side effects.

> [!hint]- Quick revision
>
> Expect-error proves a line remains rejected. A missing error becomes an error itself. Avoid casts that silence the check.
>
> **Search terms** · ts-expect-error, negative type test, compiler diagnostic, ts-ignore
>
> [TypeScript compiler directives](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html)
>
> [Related question TS-034](<08 TypeScript Compiler configuration and debugging.md#ts-034>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)

## TS-029

A dependency exposes a public interface that your application needs to extend. How does module augmentation add a field safely, and what should you verify before relying on that extension?

*Rank 49 · Compiler configuration and debugging · Design · Medium*

> [!success]- Interview answer
>
> Module augmentation adds declarations to a named module's existing exported types. It can make a documented extension point visible to the compiler, but it does not add a property to runtime objects. I first verify the package explicitly supports augmentation, the module specifier and declaration are stable, and the runtime object really receives the field. I keep the augmentation narrow, version-tested and close to the integration rather than extending a private implementation type.

> [!example]- Reasoning and worked example
>
> **An open interface can receive an application extension.** Save these as two adjacent files. With NodeNext resolution, `./plugin.mjs` resolves to the source `plugin.mts`. The type import makes the consumer a module.
>
> ~~~ts
> // plugin.mts
> export interface PluginOptions {timeoutMs: number}
>
> // consumer.mts
> import type {PluginOptions} from "./plugin.mjs";
> declare module "./plugin.mjs" {
>   interface PluginOptions {traceId?: string}
> }
> // @ts-expect-error the original required field still applies
> const incomplete: PluginOptions = {traceId: "req-7"};
> const options: PluginOptions = {timeoutMs: 500, traceId: "req-7"};
> console.log(options.timeoutMs, options.traceId);
> ~~~
>
> **Expected:** `500 req-7`. The merged interface lets the compiler accept both fields. It does not create traceId on an external object; application code or the dependency must populate it.

> [!question]- Interviewer follow-ups
>
> **How does module augmentation differ from a global merge?** It targets declarations exported by a named module, while a global interface merge changes the global type environment.
>
> **What if the dependency renames the interface?** The augmentation may stop matching or fail compilation. Pin and test supported package versions.
>
> **Why not augment a private class field?** Private implementation details are not stable extension points and may not exist at runtime.

> [!hint]- Quick revision
>
> Augmentation changes declared shape only. Check supported public name, version stability and runtime field creation.
>
> **Search terms** · module augmentation, declaration merging, public interface, type-only extension
>
> [TypeScript module reference](https://www.typescriptlang.org/docs/handbook/declaration-merging.html)
>
> [Related question TS-011](<01 TypeScript Safety and assignability.md#ts-011>) · [Return to ranked index](<00 - TypeScript Interview Index.md>)
