# JavaScript · Values and equality

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 10 · JS-011](#js-011) · [Rank 25 · JS-012](#js-012) · [Rank 33 · JS-013](#js-013) · [Rank 42 · JS-014](#js-014) · [Rank 46 · JS-015](#js-015)

## JS-011

Compare `==`, `===` and `Object.is` for `0` and `"0"`, `NaN` and itself, and `+0` and `-0`. How do Set and Map treat those values?

*Rank 10 · Values and equality · Compare · Medium*

> [!success]- Interview answer
>
> Loose equality allows type conversions, so numeric zero and the string zero compare equal there. Strict equality keeps those types separate, treats NaN as unequal to itself and treats signed zeros as equal. Object.is makes NaN equal to itself and separates positive and negative zero. Map keys and Set membership use SameValueZero, which groups signed zeros and treats NaN as the same key while keeping numbers and strings separate.

> [!example]- Reasoning and worked example
>
> **Predict the rows before reading the result.** The fourth column checks whether a set containing the first value also finds the second.
>
> ~~~js
> for (const [a, b] of [[0, "0"], [NaN, NaN], [+0, -0]]) {
>   console.log(a == b, a === b, Object.is(a, b), new Set([a]).has(b));
> }
> const keys = new Map([[NaN, "n"], [-0, "zero"], ["0", "text"]]);
> console.log(keys.get(NaN), keys.get(+0), keys.size);
> console.log(new Set([{id: 1}, {id: 1}]).size);
> ~~~
>
> **Expected:** `true false false false`, `false false true true`, `true true false true`, `n zero 3`, `2`. Two separately constructed objects remain distinct keys despite identical fields. If the business identity is id, use a validated ID as the key.

> [!question]- Interviewer follow-ups
>
> **Why prefer strict equality for customer IDs?** It exposes inconsistent input types. Normalize according to the API contract first. Converting every identifier to a number can erase meaningful leading zeros.
>
> **Does includes behave like indexOf for NaN?** Includes uses SameValueZero so it can find NaN. IndexOf uses strict equality and reports no matching index.
>
> **When could signed zero matter?** A reciprocal produces positive or negative Infinity. If a calculation depends on that distinction, Object.is can detect the sign at zero.

> [!hint]- Quick revision
>
> Choose the equality rule for the operation. Test conversion, NaN, signed zero and object identity separately.
>
> **Search terms** · strict equality, loose equality, Object.is, SameValueZero, NaN
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)
>
> [Related question JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-012

An API can return `0`, `false`, an empty string, null or a missing field. Compare `||`, `??`, optional chaining and a destructuring default. Which preserve meaningful values?

*Rank 25 · Values and equality · Trace · Easy*

> [!success]- Interview answer
>
> Logical OR uses the fallback for any falsy left operand. Nullish coalescing uses it only for null or undefined, which preserves zero, false and the empty string. Optional chaining stops property access when the guarded receiver is nullish and returns undefined. A destructuring default applies to undefined, including a missing property, but preserves an explicit null. I’d decide whether null and absence carry different business meanings.

> [!example]- Reasoning and worked example
>
> **Use JSON output to make an empty string visible.** The four columns are OR, nullish coalescing, destructuring with a default and a direct optional read.
>
> ~~~js
> for (const item of [{v: 0}, {v: false}, {v: ""}, {v: null}, {}]) {
>   const {v = "D"} = item;
>   console.log(JSON.stringify([item.v || "D", item.v ?? "D", v, item?.v]));
> }
> const missing = null;
> console.log(missing?.settings?.limit ?? 10);
> ~~~
>
> **Expected:** `["D",0,0,0]`, `["D",false,false,false]`, `["D","","",""]`, `["D","D",null,null]`, `["D","D","D",null]`, `10`. The final array element for the missing property was actually undefined. JSON serialization puts null in that array slot. Use Object.hasOwn when the presence of the key itself matters.

> [!question]- Interviewer follow-ups
>
> **Does optional chaining protect every later access?** If item exists but settings can be absent, guard settings too. Grouping an optional expression and then reading a property from its undefined result can throw.
>
> **Can I mix OR and nullish coalescing directly?** JavaScript requires parentheses when mixing these operators without an explicit grouping. State which fallback policy should apply first.
>
> **How would you handle an empty display label?** If blank means missing but zero is valid elsewhere, apply a field-specific rule such as trimming the label instead of using one global truthiness policy.

> [!hint]- Quick revision
>
> Ask which values mean absent. Preserve valid falsy values and distinguish a missing field from a deliberate null.
>
> **Search terms** · nullish coalescing, optional chaining, destructuring, falsy values
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
>
> [Related question JS-011](<03 - JavaScript Values and equality.md#js-011>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-013

Predict `1 + "2"`, `"5" - 1`, `Boolean("false")` and `Number("")`. How would you validate a numeric form field without silently turning blank input into zero?

*Rank 33 · Values and equality · Trace · Medium*

> [!success]- Interview answer
>
> One plus the string two gives the string 12 because addition can concatenate after primitive conversion. Subtraction requires numeric conversion, so the string five minus one gives 4. The nonempty string false is truthy. Number of an empty string gives zero. I’d check that the form value is a nonblank string first, define an accepted numeric format and validate the converted value against finite and domain limits.

> [!example]- Reasoning and worked example
>
> **Use an explicit input contract.** Here the quantity must be a nonnegative decimal integer within the safe integer range. Exponent notation and a sign are deliberately excluded.
>
> ~~~js
> console.log(JSON.stringify([1 + "2", "5" - 1, Boolean("false"), Number("")]));
> function quantity(raw) {
>   if (typeof raw !== "string") return null;
>   const text = raw.trim();
>   if (!/^[0-9]+$/.test(text)) return null;
>   const n = Number(text);
>   return Number.isSafeInteger(n) ? n : null;
> }
> console.log(JSON.stringify(["", "  ", "0", "12", "3x", "1e2",
>   "9007199254740993"].map(quantity)));
> ~~~
>
> **Expected:** `["12",4,true,0]` then `[null,null,0,12,null,null,null]`. The first result distinguishes text from numeric output. The second preserves an intentional zero while rejecting empty, partial and unsafe inputs. The regular expression checks the whole string and the numeric check verifies the representable range.

> [!question]- Interviewer follow-ups
>
> **Why not parseInt alone?** It can consume a valid prefix and ignore trailing text. A field like 3x should fail this contract.
>
> **What about a fractional measurement?** Define the accepted decimal and locale rules before conversion. Use Number.isFinite on the converted number and enforce units and bounds.
>
> **How do I parse a text boolean?** Accept an explicit set of strings after agreed normalization. Boolean conversion only answers whether the string is truthy.

> [!hint]- Quick revision
>
> Name the operator’s conversion rule. Validate the raw representation before converting and the domain afterward.
>
> **Search terms** · coercion, addition, numeric conversion, Boolean, Number.isFinite
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
>
> [Related question JS-012](<03 - JavaScript Values and equality.md#js-012>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-014

A checkout total calculated from decimal prices fails a strict equality check. Why? How would you represent money and handle integers beyond the safe range?

*Rank 42 · Values and equality · Debug · Medium*

> [!success]- Interview answer
>
> JavaScript Number normally stores a binary floating-point value. Many decimal fractions have no exact binary representation, so adding two approximations can produce a value slightly different from the expected decimal. I’d parse monetary input using an explicit currency scale, carry integer minor units within the safe range and define a rounding policy for percentages. Beyond that range I’d use BigInt for integers or a decimal library for fractional arithmetic and agree on a lossless wire format.

> [!example]- Reasoning and worked example
>
> **Separate rounding from integer precision.** The example assumes a two-decimal currency and amounts already supplied in minor units.
>
> ~~~js
> console.log(0.1 + 0.2 === 0.3);
> console.log(10 + 20 === 30);
> const limit = Number.MAX_SAFE_INTEGER;
> console.log(limit + 1 === limit + 2);
> const cents = BigInt("9007199254740993");
> console.log((cents + 1n).toString());
> console.log(JSON.stringify({cents: cents.toString()}));
> ~~~
>
> **Expected:** `false`, `true`, `true`, `9007199254740994`, `{"cents":"9007199254740993"}`. Around the safe integer boundary adjacent integers can collapse into one Number. Parsing the original decimal string directly avoids passing through an already rounded Number. Validate both operands and intermediate totals.

> [!question]- Interviewer follow-ups
>
> **Can I just compare with Number.EPSILON?** It represents spacing near one. Meaningful numerical tolerances depend on magnitude and domain. For money define exact unit and rounding rules explicitly.
>
> **Why not multiply a decimal Number by 100 and truncate it?** A binary approximation just below a cent boundary can lose a cent. Parse the original decimal representation or use decimal arithmetic with the required rounding rule.
>
> **Can I add a Number to a BigInt?** Arithmetic generally requires an explicit conversion to a common numeric type. BigInt division also truncates fractional results. Specify how remainders are handled.

> [!hint]- Quick revision
>
> Choose units, representation, rounding point and serialization together. Test fractional values and the safe-integer boundary.
>
> **Search terms** · IEEE 754, minor units, safe integers, BigInt, JSON
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)
>
> [Related question JS-012](<03 - JavaScript Values and equality.md#js-012>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-015

Why does JSON serialization change values such as `undefined`, dates and `NaN`? What should an API contract do with cycles or unsupported types?

*Rank 46 · Values and equality · Compare · Medium*

> [!success]- Interview answer
>
> JSON has a smaller value model than JavaScript. Stringify omits object properties with undefined values and uses null for unsupported array entries such as undefined. Non-finite numbers become null. A normal valid Date serializes through its toJSON method to an ISO timestamp string. A cycle or an ordinary BigInt can cause an exception. I’d define a wire schema and deliberate encodings before sending the payload.

> [!example]- Reasoning and worked example
>
> **Round-trip a small payload.** Check for both silent changes and hard failures.
>
> ~~~js
> const payload = {
>   missing: undefined, values: [undefined, NaN, Infinity],
>   at: new Date("2025-01-01T00:00:00Z")
> };
> const text = JSON.stringify(payload);
> const parsed = JSON.parse(text);
> console.log(Object.hasOwn(parsed, "missing"), parsed.values.every(x => x === null));
> console.log(typeof parsed.at, parsed.at);
> const cycle = {};
> cycle.self = cycle;
> for (const value of [cycle, 1n]) {
>   try { JSON.stringify(value); }
>   catch (error) { console.log(error.name); }
> }
> ~~~
>
> **Expected:** `false true`, `string 2025-01-01T00:00:00.000Z`, `TypeError`, `TypeError`. Parsing does not reconstruct a Date automatically. A missing field and a field explicitly set to null can imply different update semantics. Avoid letting serialization accidentally choose between them.

> [!question]- Interviewer follow-ups
>
> **How would you encode a large account ID?** Send a decimal string with a documented format. Validate it before converting to BigInt in systems that need integer arithmetic.
>
> **What about a graph with backreferences?** Represent entities once and connect them with stable IDs. Validate references during reconstruction. A graph with repeated but acyclic references can serialize the same data more than once.
>
> **Is a JSON round trip a general deep copy?** It loses types and values as shown. Choose structuredClone for supported in-memory data or an explicit domain conversion when class behavior matters.

> [!hint]- Quick revision
>
> Test omissions, silent conversions and thrown errors separately. Define a reversible encoding where identity and precision matter.
>
> **Search terms** · JSON.stringify, Date, undefined, NaN, BigInt, circular reference
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
>
> [Related question JS-016](<04 - JavaScript Objects and prototypes.md#js-016>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
