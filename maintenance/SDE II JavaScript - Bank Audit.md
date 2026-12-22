# JavaScript bank audit

[JavaScript index](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript/00 - JavaScript Interview Index.md>) · [Prompt review](<SDE II JavaScript - Ranked Questions.md>) · [Coverage decisions](<SDE II JavaScript - Coverage Review.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

## Scope

All 50 ranked prompts have one worked answer and three answered follow-ups. Ten topic notes cover language bindings, function calls, equality, prototypes, array operations, promises and scheduling, timers and cancellation, DOM events, browser networking and storage, and modules and memory.

The bank assumes modern ECMAScript and labels host-specific behavior. It keeps JavaScript runtime questions separate from TypeScript type checking and React component behavior. Browser CORS and cookies are taught from the page’s observable side. The HTTP bank owns protocol design.

Candidate accounts in the prompt review are anecdotes, not company-wide frequency evidence. Priorities combine recurrence in those accounts with relevance, prerequisites and practical transfer.

## Reproduction

From the repository root, run the JavaScript module fixtures, the local HTML fixtures, the site regression tests, the production build and the combined verification.

~~~text
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --examples-JS
node maintenance/check-sde-browser.cjs
cd website
npm test
npm run build
cd ..
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --rendered
~~~

The browser runner uses local headless Chrome. It runs six browser-only samples from the notes, with no external requests. A site build is still required after editing content. The offline prompt hashes live in [the JavaScript review pin file](<sde-js-review.json>). They do not register any production or live practice exercises.

## Verification evidence

- All 37 standalone JavaScript snippets ran under Node 24.13.0 as ES modules. Their console output matched the answer text.
- Six HTML fixtures passed in Chrome. They exercise delegated DOM clicks, listener teardown, event propagation, parser readiness, chunked work and safe link rendering. The cookie and CORS cases use evidence tables rather than network calls.
- The 50 prompt texts matched the reviewed hashes at ranks 1–50. The extractor returned all 150 Java, Python and JavaScript prompts correctly in both forward and reversed order. Missing sections and altered or appended answer text failed closed.
- The site parser caught a nested JavaScript code-expression formatting error in an earlier build. The corrected source now passes the Markdown preflight and Docusaurus build.
- JS-028, JS-036 and JS-037 use simulated diagnostics. Timings and memory figures in those answers are teaching fixtures, not production observations.
