# 04 TypeScript · review of bafbd61

The opening questions emphasize boundary validation, narrowing and generic API design. TS-009 is especially important at rank 7. The closure and callback cases at ranks 31 and 47 both copy a text field. Differentiate them by demonstrating an actual reassignment that loses narrowing in the first case and a mutation the checker misses in the second.

## Findings

### High · A union key breaks the setter guarantee

[TS-009 · rank 7 · line 62](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/03 TypeScript Generics and relationships.md#ts-009>)

Add `function assign(k: keyof User) { set(user, k, 8) }` and call `assign("id")`. The compiler accepts the call and typeof user.id becomes number. The follow-up acknowledges union inference without explaining this consequence. Narrow the key first or accept a discriminated union of key/value tuples for the concrete row type. Add a rejection test for this union case alongside the literal-key test.

### High · The spread result can promise methods it lacks

[TS-006 · rank 20 · line 160](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/04 TypeScript Inference and API design.md#ts-006>)

Pass a class instance with an own id and a prototype method greet. The inferred result allows copy.greet(), but typeof copy.greet is undefined. The declared generic return preserves the method while the copy drops it. Return a wrapper containing the original object and timestamp, or narrow the example to a known plain data shape and explicitly describe that restriction.

### Medium · The code omits Required from the explanation

[TS-014 · rank 42 · line 303](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/05 TypeScript Type construction and transformations.md#ts-014>)

The compiler accepts {id:"x"} for OptionalKeys<{id:string;name:string;active?:boolean},"name">. Active stays optional contrary to the requested contract. Use Required<Omit<T,K>> & Partial<Pick<T,K>> as the spoken answer already suggests. Include an originally optional field and a negative test for its omission.

### Low · The worked example stops before module augmentation

[TS-029 · rank 49 · line 202](<../../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/04 TypeScript/08 TypeScript Compiler configuration and debugging.md#ts-029>)

Two same-scope declarations demonstrate merging, but a learner never sees the module specifier or the import that makes the augmentation file a module. Provide an exported interface in a small local module, augment it in a second file and test the resulting consumer.

## Verification and limits

Surveyed all 50 prompts and answer openings. Read selected complete examples and follow-ups including ranks 7, 10, 20, 31, 42, 47 and 49. The supplied --examples-TS run passed. I compiled an additional fixture using the three actual helpers with TypeScript 5.9.3, strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes and NodeNext. All three counterexamples compiled and ran.
