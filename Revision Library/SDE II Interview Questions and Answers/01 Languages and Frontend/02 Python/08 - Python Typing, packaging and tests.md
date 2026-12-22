# Python · Typing, packaging and tests

[Python interview index](<00 - Python Interview Index.md>)

[Rank 24 · PY-043](#py-043) · [Rank 30 · PY-039](#py-039) · [Rank 35 · PY-042](#py-042) · [Rank 41 · PY-040](#py-040) · [Rank 42 · PY-044](#py-044) · [Rank 46 · PY-041](#py-041)

## PY-043

A client should retry one transient failure, then succeed or stop at its retry limit. How would you test both paths with pytest without calling a real endpoint or sleeping?

*Rank 24 · Typing, packaging and tests · Code · Medium*

> [!success]- Interview answer
>
> I’d make the retry policy explicit in terms of total attempts. Then I’d replace both the client and delay function where the code looks them up. A scripted fake would time out once and succeed, time out twice, or fail permanently. I’d assert the final result or error, the number of calls and exactly when a delay occurred. That catches a retry loop that sleeps even after its last attempt.

> [!example]- Reasoning and worked example
>
> **Run this as a pytest file.** The fixture patches the current module, where load resolves the two names. The real functions deliberately fail if reached.
>
> ~~~python
> import sys
> from unittest.mock import Mock
> import pytest
>
> def request():
>     raise AssertionError("unexpected network")
>
> def pause(seconds):
>     raise AssertionError("unexpected wait")
>
> def load():
>     for attempt in range(2):
>         try:
>             return request()
>         except TimeoutError:
>             if attempt == 1:
>                 raise
>             pause(0.1)
>
> @pytest.fixture
> def deps(monkeypatch):
>     client, delay = Mock(), Mock()
>     module = sys.modules[__name__]
>     monkeypatch.setattr(module, "request", client)
>     monkeypatch.setattr(module, "pause", delay)
>     return client, delay
>
> @pytest.mark.parametrize("script,error,calls", [
>     ([TimeoutError(), "ok"], None, 2),
>     ([TimeoutError(), TimeoutError()], TimeoutError, 2),
>     ([ValueError()], ValueError, 1),
>     (["ok"], None, 1),
> ])
> def test_load(deps, script, error, calls):
>     client, delay = deps
>     client.side_effect = script
>     if error:
>         with pytest.raises(error):
>             load()
>     else:
>         assert load() == "ok"
>     assert client.call_count == calls
>     if calls == 2:
>         delay.assert_called_once_with(0.1)
>     else:
>         delay.assert_not_called()
> ~~~
>
> **Expected:** `4 passed`. Each parameter gets a fresh fixture. The failing cases would expose retrying a permanent error or consuming more responses than the script supplies.

> [!question]- Interviewer follow-ups
>
> **Why patch at lookup?** If the service used from transport import request, its module already holds its own binding. Replacing transport.request later may leave the service calling the original.
>
> **Would a fake replace every integration test?** No. Test real encoding, timeouts and response parsing against a controlled local endpoint separately. The unit test isolates the policy.
>
> **How would you test jitter?** Inject a deterministic random source, check the permitted delay range and ensure the remaining deadline bounds the wait.

> [!hint]- Quick revision
>
> Script outcomes. Verify result, attempts and delays. Remove real waiting and restore each patched name.
>
> **Search terms** · pytest, fixture, parametrization, monkeypatch, retry limit, Mock
>
> [pytest monkeypatch](https://docs.pytest.org/en/stable/how-to/monkeypatch.html) · [pytest parametrization](https://docs.pytest.org/en/stable/how-to/parametrize.html)
>
> [Related question PY-014](<03 - Python Functions and decorators.md#py-014>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-039

A type-annotated handler receives `{"quantity": "3"}` where an integer is expected. Why did the annotation allow it, and how would you distinguish a missing field, null and an invalid type?

*Rank 30 · Typing, packaging and tests · Design · Medium*

> [!success]- Interview answer
>
> Python annotations describe a contract for tools. They don’t automatically validate a dictionary produced by JSON decoding. I’d handle incoming data as untrusted object values, check the shape and distinguish a missing quantity from an explicit null. For this endpoint I’d default an omitted quantity to one, reject null and reject strings and booleans. Then I’d return a value with a simpler internal type. Those are product decisions, so I’d confirm them before coding.

> [!example]- Reasoning and worked example
>
> **Make valid and invalid cases observable.** NotRequired describes whether a key must exist. A union with None describes which values are admitted by the transport model. The domain rule below is stricter.
>
> ~~~python
> from typing import NotRequired, TypedDict
>
> class Payload(TypedDict):
>     quantity: NotRequired[int | None]
>
> def quantity(raw: object) -> int:
>     if not isinstance(raw, dict):
>         raise ValueError("object required")
>     if "quantity" not in raw:
>         return 1
>     q = raw["quantity"]
>     if q is None:
>         raise ValueError("null")
>     if type(q) is not int or q <= 0:
>         raise ValueError("positive integer required")
>     return q
>
> for body in ({}, {"quantity": None}, {"quantity": "3"},
>              {"quantity": True}, {"quantity": 3}):
>     try:
>         print(quantity(body))
>     except ValueError as exc:
>         print(exc)
> ~~~
>
> **Expected:** `1`, `null`, `positive integer required`, `positive integer required`, `3`. Bool is a subclass of int, so an ordinary isinstance check would accept True. Exact type is appropriate here for decoded JSON primitives. A business maximum should be validated as well if one exists.

> [!question]- Interviewer follow-ups
>
> **Why not just use get?** With its implicit None default, get collapses absence and explicit null. Use membership or a private sentinel when they differ.
>
> **Would cast validate this payload?** Typing.cast changes the type checker’s view and leaves the runtime value untouched. Validate first.
>
> **When would you accept the string?** Only under an explicit coercion contract with tests for whitespace, signs, precision and range. Keep that conversion at the boundary.

> [!hint]- Quick revision
>
> Separate shape, presence, permitted values and business validation. Test null, missing, string and boolean independently.
>
> **Search terms** · TypedDict, NotRequired, optional fields, validation, bool and int
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/typing.html)
>
> [Related question PY-002](<01 - Python Names and object semantics.md#py-002>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-042

Importing a module starts a worker twice in development and a circular import sometimes fails. What runs during import, and how would you restructure the entry point?

*Rank 35 · Typing, packaging and tests · Debug · Medium*

> [!success]- Interview answer
>
> Python normally checks sys.modules for the requested module name. On first load it creates a module, registers it and executes top-level code. A circular import can therefore find a module before its definitions are ready. A development reloader, child process or the same file loaded under a different name can run setup again. I’d move worker startup into an explicit entry point and log process ID and module name before blaming the cache.

> [!example]- Reasoning and worked example
>
> **Use a temporary module to separate import from execution.** This fixture runs in its own interpreter and modifies the search path only during the test.
>
> ~~~python
> import importlib
> import subprocess
> import sys
> from pathlib import Path
> from tempfile import TemporaryDirectory
>
> with TemporaryDirectory() as d:
>     file = Path(d) / "demo_worker.py"
>     file.write_text(
>         "print('loaded')\n"
>         "def main(): print('started')\n"
>         "if __name__ == '__main__': main()\n",
>         encoding="utf-8")
>     sys.path.insert(0, d)
>     try:
>         a = importlib.import_module("demo_worker")
>         b = importlib.import_module("demo_worker")
>         print(a is b)
>         output = subprocess.check_output([sys.executable, str(file)], text=True)
>         print(output.strip().replace("\n", "/"))
>     finally:
>         sys.path.pop(0)
>         sys.modules.pop("demo_worker", None)
> ~~~
>
> **Expected:** `loaded`, `True`, `loaded/started`. The two imports reuse a module within one interpreter. The separate process executes the file as its main module and calls the guarded entry point. The guard alone cannot ensure one scheduled job across multiple deployed replicas.

> [!question]- Interviewer follow-ups
>
> **How does a cycle fail?** A imports B before defining Config. B immediately imports Config from A and finds a partially initialized module. Move shared types into a lower-level module or inject the dependency during setup.
>
> **Is a package a separate concept?** A package is a module capable of containing submodules. Importing a regular package can execute its `__init__`.py. Namespace packages can span directories without that file.
>
> **Should I delete sys.modules entries in production to reload code?** Existing references can retain old objects while later imports create new ones. Use a controlled restart and make startup idempotent.

> [!hint]- Quick revision
>
> Trace names and processes. Separate import-time definition from side effects and design away circular initialization.
>
> **Search terms** · import cache, package, circular import, `__main__`, worker startup
>
> [Python 3.13 reference](https://docs.python.org/3.13/reference/import.html)
>
> [Related question PY-036](<07 - Python Runtime and diagnostics.md#py-036>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-040

A report service must accept either a database reader or a fake. Use a `Protocol` and a generic return type to keep the reader replaceable without forcing inheritance.

*Rank 41 · Typing, packaging and tests · Code · Medium*

> [!success]- Interview answer
>
> I’d define the smallest operation the report needs in a Protocol and parameterize it by the result type. A reader that only produces values can use a covariant type variable. Both the database adapter and fake can satisfy that contract through their method signatures, without inheriting the protocol. A generic helper then links the reader’s output type to the type returned to its caller. I’d still validate external data at the adapter boundary.

> [!example]- Reasoning and worked example
>
> **Follow the type through the call.** This demonstration uses a dictionary as the fake and an injected lookup function in the adapter. It does not open a database.
>
> ~~~python
> from typing import Callable, Protocol, TypeVar
>
> T_co = TypeVar("T_co", covariant=True)
> T = TypeVar("T")
>
> class Reader(Protocol[T_co]):
>     def read(self, key: str) -> T_co: ...
>
> class Adapter:
>     def __init__(self, lookup: Callable[[str], int]):
>         self.lookup = lookup
>     def read(self, key: str) -> int:
>         return self.lookup(key)
>
> class Fake:
>     def read(self, key: str) -> int:
>         return {"orders": 7}[key]
>
> def report(source: Reader[T], key: str) -> T:
>     return source.read(key)
>
> for reader in (Fake(), Adapter(lambda key: 7)):
>     print(report(reader, "orders"))
> ~~~
>
> **Expected:** `7` then `7`. The example tests substitutability on one input. A static checker can infer an integer from a Reader of int. Assigning a reader whose read method returns a string to a variable declared as Reader of int should be rejected by static analysis. This language runtime alone does not check it.

> [!question]- Interviewer follow-ups
>
> **Why covariance?** A source promising a more specific result can stand in for a source promising a broader result. Adding a write method that consumes the same type would change the variance requirements.
>
> **What would runtime_checkable give me?** A limited structural instance check for members. It does not verify method type signatures or validate returned data.
>
> **What about missing keys?** Define the same semantics for both adapters. Returning None in one and raising KeyError in the other can violate substitutability even if happy-path tests pass.

> [!hint]- Quick revision
>
> Declare the consumed behavior. Connect the output type to the caller. Test error semantics as well as method shape.
>
> **Search terms** · Protocol, structural subtyping, TypeVar, generic reader, test double
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/typing.html)
>
> [Related question PY-039](<08 - Python Typing, packaging and tests.md#py-039>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-044

A test passes alone and fails in a suite after another test changes an environment variable and a shared cache. How would you isolate it and choose fixture scope?

*Rank 42 · Typing, packaging and tests · Debug · Medium*

> [!success]- Interview answer
>
> I’d run the failing test alone, then immediately after the suspected polluter, and identify which process-wide state survives. I’d let monkeypatch restore environment changes and clear the application cache on both entry and teardown of a function-scoped fixture. Environment restoration alone won’t remove an already cached value. I’d keep shared fixtures for expensive read-only resources or fixtures with explicit isolation between tests.

> [!example]- Reasoning and worked example
>
> **Reproduce the stale observation.** A cached configuration reader has no arguments. The environment is an invisible input.
>
> ~~~python
> import os
> from functools import lru_cache
> import pytest
>
> @lru_cache(maxsize=1)
> def region():
>     return os.environ["SDE_TEST_REGION"]
>
> @pytest.fixture
> def isolated(monkeypatch):
>     region.cache_clear()
>     try:
>         yield monkeypatch
>     finally:
>         region.cache_clear()
>
> @pytest.mark.parametrize("value", ["east", "west"])
> def test_region(isolated, value):
>     isolated.setenv("SDE_TEST_REGION", value)
>     assert region() == value
>
> def test_refresh(isolated):
>     isolated.setenv("SDE_TEST_REGION", "old")
>     assert region() == "old"
>     isolated.setenv("SDE_TEST_REGION", "new")
>     assert region() == "old"
>     region.cache_clear()
>     assert region() == "new"
> ~~~
>
> **Expected:** `3 passed`. The last test demonstrates the defect and refresh in one deterministic execution. Clearing in finally protects the suite when an assertion fails after yield. Monkeypatch restores the previous environment value, including absence.

> [!question]- Interviewer follow-ups
>
> **What if the fixture fails before yield?** Teardown code after a yield that was never reached cannot be relied on. Register cleanup as resources are acquired or use context managers and finally blocks covering setup.
>
> **Can a session fixture depend on a function-scoped monkeypatch?** That would require a shorter-lived dependency to outlive its scope. Keep each patch local or use a deliberately managed context with appropriate lifetime.
>
> **Why might this still fail in parallel?** Threads in the same process observe shared environment changes. Prefer injecting configuration when simultaneous tests must use different values.

> [!hint]- Quick revision
>
> Reproduce order dependence, isolate each state owner and restore it even on failure.
>
> **Search terms** · pytest fixture scope, monkeypatch, teardown, cache isolation
>
> [pytest fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html)
>
> [Related question PY-043](<08 - Python Typing, packaging and tests.md#py-043>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-041

The same project imports different dependency versions on two laptops. How would you identify the active interpreter, rebuild an isolated environment and make the next install reproducible?

*Rank 46 · Typing, packaging and tests · Debug · Medium*

> [!success]- Interview answer
>
> I’d inspect the interpreter used by the failing process, the module file it actually imported and the installed distribution version. A command named pip can target a different interpreter, and a local file can shadow a package even when both laptops have identical versions. I’d rebuild in a fresh virtual environment using the agreed Python version, install the reviewed dependency lock and run the same smoke test and dependency checks in CI.

> [!example]- Reasoning and worked example
>
> **Run this from the process context you want to diagnose.** The fixture uses the standard library so that it also runs before project dependencies are installed. Substitute the failing module in an actual diagnosis.
>
> ~~~python
> import importlib.util
> import sys
> from pathlib import Path
>
> spec = importlib.util.find_spec("json")
> print(Path(sys.executable).is_file())
> print(spec is not None and spec.origin is not None)
> print(Path(spec.origin).name)
> ~~~
>
> **Expected:** `True`, `True`, `__init__.py` for this clean CPython installation. Inspect the full sys.executable, spec.origin, sys.path and sys.version locally when comparing machines. A file called json.py in the working directory can change resolution.
>
> **Rebuild sequence.** Create a fresh environment with the selected interpreter using `python -m venv .venv`. Use its Python executable for `-m pip --version`, installation from the project’s locked requirements and `-m pip check`. Compare `importlib.metadata.version("distribution-name")` with the expected lock entry, then run the application’s imports. A package’s import name can differ from its distribution name.

> [!question]- Interviewer follow-ups
>
> **Is pyproject.toml enough?** It declares project metadata and dependency constraints. Ranges can resolve differently over time. Commit a lock or a fully resolved, reviewed installation input suitable for the target platform.
>
> **Can I copy the virtual environment to the other laptop?** Rebuild it. Paths inside scripts, platform wheels and compiled dependencies may bind it to a particular machine.
>
> **Why can a notebook still disagree?** The active kernel may point at another interpreter. Run the same inspection from inside that kernel and restart it after an environment change.

> [!hint]- Quick revision
>
> Compare the running interpreter, actual import location and distribution metadata. Rebuild cleanly and verify behavior.
>
> **Search terms** · venv, sys.executable, pip, import path, dependency locking
>
> [Python 3.13 reference](https://docs.python.org/3.13/library/venv.html)
>
> [Related question PY-042](<08 - Python Typing, packaging and tests.md#py-042>) · [Return to ranked index](<00 - Python Interview Index.md>)
