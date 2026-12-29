# Python · NumPy and pandas

[Python interview index](<00 - Python Interview Index.md>)

[Rank 43 · PY-049](#py-049) · [Rank 45 · PY-045](#py-045) · [Rank 47 · PY-046](#py-046) · [Rank 48 · PY-047](#py-047) · [Rank 49 · PY-048](#py-048) · [Rank 50 · PY-050](#py-050)

## PY-049

A pandas merge with a customer table doubled the order total. How would you prove which keys multiplied rows, enforce the intended relationship and handle missing keys?

*Rank 43 · NumPy and pandas · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d start from the intended grain, one row per order, and compare row count, unique order IDs and total amount before and after the join. I’d count occurrences of each join key on both sides. If two customer records match one order, that order contributes twice. I’d require many-to-one validation, decide which customer version is valid and handle missing keys explicitly. Pandas can match null join keys to each other, which differs from an ordinary SQL equality join.

> [!example]- Reasoning and worked example
>
> **Make the inflation visible.** Assume the highest version is the current customer record. Orders with no known customer must remain in the total as unmatched orders.
>
> ~~~python
> import pandas as pd
>
> orders = pd.DataFrame({"order": [1, 2], "id": ["A", None], "amount": [40, 60]})
> customers = pd.DataFrame({"id": ["A", "A", None, None], "version": [1, 2, 1, 2]})
> bad = orders.merge(customers, how="left", on="id")
> print(len(bad), bad["amount"].sum())
> print(bad.groupby("order").size().to_dict())
> try:
>     orders.merge(customers, on="id", validate="many_to_one")
> except pd.errors.MergeError:
>     print("duplicate dimension")
>
> valid = customers.dropna(subset=["id"])
> current = valid.sort_values("version").drop_duplicates("id", keep="last")
> good = orders.merge(current, on="id", how="left",
>                     validate="many_to_one", indicator=True)
> assert good["order"].is_unique
> print(len(good), good["amount"].sum(), good["_merge"].tolist())
> ~~~
>
> **Expected:** `4 200`, `{1: 2, 2: 2}`, `duplicate dimension`, `2 100 ['both', 'left_only']`. Two A rows match the first order. Two missing IDs also match the second. Removing missing dimension keys avoids that accidental relationship. For each matching key the output has left count times right count rows. Check for version ties before applying the latest-record policy.

> [!question]- Interviewer follow-ups
>
> **Why not drop duplicates after merging?** Rows may differ by customer version and survive. Dropping by amount could delete two legitimate orders. Resolve cardinality using business keys and a documented selection rule.
>
> **What if the order needs the customer status at purchase time?** Latest is then incorrect. Use an effective-time match and check that each order falls into exactly one validity interval.
>
> **Does validate catch unmatched orders?** It checks key uniqueness for the selected relationship. Use a left join with indicator and reconcile unmatched IDs separately.

> [!hint]- Quick revision
>
> State the grain, count matches per key, validate the relationship and reconcile both money and rows.
>
> **Search terms** · pandas merge, join cardinality, validate, null keys, duplicate dimensions
>
> [pandas 2.3 merge](https://pandas.pydata.org/pandas-docs/version/2.3.3/reference/api/pandas.merge.html)
>
> [Related question PY-007](<02 - Python Collections and transformations.md#py-007>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-045

For a million numeric values, when would you prefer a NumPy array to a Python list? Explain what `x * 2` does for each and how dtype affects correctness and memory.

*Rank 45 · NumPy and pandas · Compare · Medium*

> [!success]- Interview answer
>
> For dense homogeneous numeric data I’d usually choose a NumPy array because it stores fixed-width values in a compact buffer and supports operations implemented in compiled loops. For a Python list, multiplying by two repeats the sequence. For a numeric array it doubles each element. I’d choose the dtype from the required range and precision. Converting a list for one tiny operation can cost more than the vectorized computation saves.

> [!example]- Reasoning and worked example
>
> **Predict both shape and values.** The fixture intentionally overflows a signed eight-bit integer and widens before trying again.
>
> ~~~python
> import numpy as np
>
> values = [60, 100]
> x = np.array(values, dtype=np.int8)
> print(values * 2)
> print((x * 2).tolist())
> print((x.astype(np.int32) * 2).tolist())
> print(x.nbytes, x.astype(np.int32).nbytes)
> ~~~
>
> **Expected:** `[60, 100, 60, 100]`, `[120, -56]`, `[120, 200]`, `2 8`. The signed eight-bit range ends at 127. Widening after multiplication would preserve the already corrupted value. One million float64 values consume 8,000,000 payload bytes before array metadata and any temporary buffers. A Python list holds references and its numeric objects can require additional storage.

> [!question]- Interviewer follow-ups
>
> **Why might vectorization increase peak memory?** A chain of operations can allocate full-size intermediate arrays. Reuse output buffers where safe or process blocks.
>
> **Is an object-dtype array equivalent?** It stores references to Python objects. Operations can invoke Python code and lose the fast numeric path. Check dtype after parsing mixed inputs.
>
> **How would you benchmark fairly?** Measure conversion separately and end to end, verify matching numerical results, warm up and compare realistic batch sizes and memory peaks.

> [!hint]- Quick revision
>
> Predict sequence versus numeric behavior. Check range before arithmetic and include conversion and temporaries in the cost.
>
> **Search terms** · NumPy ndarray, vectorization, dtype, overflow, nbytes
>
> [NumPy data types](https://numpy.org/doc/1.26/user/basics.types.html)
>
> [Related question PY-029](<06 - Python Concurrency and async work.md#py-029>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-046

A NumPy batch has shape `(3, 2)`. Subtract one offset per column and then one per row. Which shapes broadcast correctly, and how could a square input hide a bug?

*Rank 47 · NumPy and pandas · Trace · Medium*

> [!success]- Interview answer
>
> Broadcasting compares dimensions from the right. Two dimensions are compatible if they match or one is one, with missing leading dimensions treated as one. For a three-by-two batch I’d subtract a length-two vector for columns. For rows I’d reshape three offsets to three-by-one. A square matrix is dangerous because a length-three vector fits a three-by-three array but acts along the columns even if I intended rows.

> [!example]- Reasoning and worked example
>
> **Use values that make a wrong axis obvious.** Each row has a distinct baseline.
>
> ~~~python
> import numpy as np
>
> x = np.array([[10, 20], [30, 40], [50, 60]])
> cols = np.array([1, 2])
> rows = np.array([1, 3, 5])
> print((x - cols).tolist())
> print((x - rows[:, None]).tolist())
> try:
>     x - rows
> except ValueError:
>     print("incompatible")
> square = np.zeros((3, 3), dtype=int)
> print((square - rows)[0].tolist())
> print((square - rows[:, None])[0].tolist())
> ~~~
>
> **Expected:** `[[9, 18], [29, 38], [49, 58]]`, `[[9, 19], [27, 37], [45, 55]]`, `incompatible`, `[-1, -3, -5]`, `[-1, -1, -1]`. Adding a singleton axis makes each row offset apply across both columns. On the square input both expressions succeed but give different first rows. Test values as well as shape.

> [!question]- Interviewer follow-ups
>
> **Does broadcasting allocate a tiled copy?** NumPy can reuse the smaller operand without materializing every repetition. An ordinary subtraction still produces storage for its result.
>
> **How could two vectors create a huge matrix?** Subtracting shape (n, 1) from shape (m,) gives (n, m). Estimate the output bytes before constructing all pairwise differences.
>
> **Why keep dimensions when taking a mean?** For row centering, mean with axis=1 and keepdims=True returns a column of row means that broadcasts against the original matrix.

> [!hint]- Quick revision
>
> Align trailing dimensions. Label rows and columns explicitly. Test a nonsquare case and a square case with distinct values.
>
> **Search terms** · NumPy broadcasting, singleton dimension, axis alignment, shape
>
> [NumPy broadcasting](https://numpy.org/doc/1.26/user/basics.broadcasting.html)
>
> [Related question PY-045](<09 - Python NumPy and pandas.md#py-045>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-047

Updating a NumPy slice changes the source array, but updating a selection made with a list of indices does not. Why, and how would you verify memory sharing?

*Rank 48 · NumPy and pandas · Debug · Medium*

> [!success]- Interview answer
>
> A basic NumPy slice typically gives a view over the same data with its own shape and strides. An advanced indexing read such as selecting positions with a list creates a copy. Mutating the view can change the original. Mutating the separate result cannot. I’d use np.shares_memory on the arrays and test a known write. Direct indexed assignment to the original is a separate operation and can update it even with advanced indices.

> [!example]- Reasoning and worked example
>
> **Compare a read followed by mutation with assignment to the original.** The selection addresses the same positions in both cases.
>
> ~~~python
> import numpy as np
>
> x = np.arange(6)
> view = x[1:5:2]
> picked = x[[1, 3]]
> print(np.shares_memory(x, view), np.shares_memory(x, picked))
> view[0] = 40
> picked[1] = 70
> print(x.tolist())
> x[[1, 3]] = [8, 9]
> print(x.tolist(), view.tolist())
> print(picked.tolist())
> ~~~
>
> **Expected:** `True False`, `[0, 40, 2, 3, 4, 5]`, `[0, 8, 2, 9, 4, 5] [8, 9]`, `[1, 70]`. Picked held its own earlier values. Direct assignment invokes the source array’s indexed write, and the existing view observes the change.

> [!question]- Interviewer follow-ups
>
> **Why copy a tiny view deliberately?** It can retain a very large backing allocation. A small independent copy lets the original storage become reclaimable when the other owners release it.
>
> **Is checking .base is x sufficient?** A view can point to a different ancestor in a chain. Use shares_memory when actual overlap matters. Exact overlap checks can be costly on complicated strides.
>
> **What if I write `x[[1, 3]][0] = 5`?** The first indexing step creates a temporary copy. The second step edits that temporary. Use an assignment directly targeting x.

> [!hint]- Quick revision
>
> Follow the object receiving the write. A view aliases storage. An advanced-index read produces separate values.
>
> **Search terms** · basic slicing, advanced indexing, shares_memory, views, copies
>
> [NumPy copies and views](https://numpy.org/doc/1.26/user/basics.copies.html)
>
> [Related question PY-046](<09 - Python NumPy and pandas.md#py-046>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-048

A pandas table has duplicate event IDs, missing amounts and a nonconsecutive index. Keep the latest row for each ID and total amounts by department. How would you make the null and tie policies explicit?

*Rank 49 · NumPy and pandas · Code · Medium*

> [!success]- Interview answer
>
> I’d define latest by event time and break equal timestamps using arrival order. I’d reject missing event IDs and timestamps, retain an unknown department as its own group and keep a group with no observed amounts as missing. Then I’d sort stably, keep the last row per event ID and aggregate the surviving amounts with min_count set to one. The original DataFrame index should never decide which event wins.

> [!example]- Reasoning and worked example
>
> **Test replacement, tie resolution and missing amounts together.** The index labels are intentionally unrelated to row positions. Assume integer timestamps and valid IDs in this fixture.
>
> ~~~python
> import pandas as pd
>
> df = pd.DataFrame({
>     "id": ["a", "b", "a", "b", "c"],
>     "time": [1, 2, 3, 2, 4],
>     "dept": ["X", "X", "Y", "X", None],
>     "amount": [10, 20, None, 25, 7]
> }, index=[80, 40, 10, 90, 20])
> if df[["id", "time"]].isna().any().any():
>     raise ValueError("missing event key")
> print(df.loc[10, "id"], df.iloc[1]["id"])
> latest = df.sort_values("time", kind="stable").drop_duplicates("id", keep="last")
> totals = latest.groupby("dept", dropna=False)["amount"].sum(min_count=1)
> print(int(totals.loc["X"]), bool(pd.isna(totals.loc["Y"])))
> print(int(totals[totals.index.isna()].iloc[0]))
> ~~~
>
> **Expected:** `a b`, `25 True`, `7`. Loc selects label 10 while iloc selects position one. B’s two rows share a timestamp so the later input wins. A’s newer Y row replaces the X amount completely. Its missing amount stays unknown. The missing department survives because dropna is false. Sorting dominates at O(n log n) time in the usual comparison model.

> [!question]- Interviewer follow-ups
>
> **What if source arrival order is unreliable?** Use a durable revision number or ingestion sequence as the tie breaker. Reject conflicting rows with identical versions when no reliable ordering exists.
>
> **Why not fill missing amounts with zero first?** That collapses unknown into a known zero. Use that policy only if the business defines it explicitly.
>
> **What if two rows represent separate transactions under one customer?** Customer ID is then the wrong deduplication key. Establish the event grain before discarding any rows.

> [!hint]- Quick revision
>
> Choose identity, timestamp, tie rule and null policies before sorting. Verify group totals against the selected rows.
>
> **Search terms** · pandas loc, iloc, stable sorting, drop_duplicates, groupby, min_count
>
> [pandas sort_values](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html) · [Grouped sum](https://pandas.pydata.org/docs/reference/api/pandas.core.groupby.DataFrameGroupBy.sum.html)
>
> [Related question PY-049](<09 - Python NumPy and pandas.md#py-049>) · [Return to ranked index](<00 - Python Interview Index.md>)

## PY-050

A CSV exceeds available memory. Compute total and mean per account using pandas chunks. Why can averaging the chunk means be wrong, and when would you push the work into SQL?

*Rank 50 · NumPy and pandas · Design · Hard*

> [!success]- Interview answer
>
> I’d read only the needed columns in chunks, using an explicit account type. For each account I’d accumulate a sum and a count of nonmissing amounts across chunks. Divide once at the end. Averaging chunk means gives a tiny chunk as much weight as a large one. Memory still grows with distinct accounts, so if the data already lives in a database or the group state cannot fit, I’d aggregate there or partition externally.

> [!example]- Reasoning and worked example
>
> **Use uneven groups.** Account A contributes two values in the first chunk and one in the second. Amounts are integer cents. B has no observed amount. Only empty fields count as missing. NA is a valid account code.
>
> ~~~python
> from collections import defaultdict
> from io import StringIO
> import pandas as pd
>
> source = StringIO("account,cents\nA,10\nA,20\nA,90\nB,\nNA,10\n")
> state = defaultdict(lambda: [0, 0])
> with pd.read_csv(source, chunksize=2, usecols=["account", "cents"],
>                  keep_default_na=False, na_values={"account": [""], "cents": [""]},
>                  dtype={"account": "string", "cents": "Int64"}) as chunks:
>     for chunk in chunks:
>         if chunk["account"].isna().any():
>             raise ValueError("missing account")
>         partial = chunk.groupby("account")["cents"].agg(["sum", "count"])
>         for account, total, count in partial.itertuples(name=None):
>             state[account][0] += int(total)
>             state[account][1] += int(count)
>
> for key in sorted(state):
>     total, count = state[key]
>     print(key, total if count else None, total / count if count else None)
> ~~~
>
> **Expected:** `A 120 40.0` then `B None None` and `NA 10 10.0`. The two A means are 15 and 90. Their simple average is 52.5. The correct mean is (30 + 90) divided by (2 + 1), which is 40. The zero count distinguishes all-missing B from an actual zero. For financial reporting choose a rounding rule and verify that partial fixed-width sums cannot overflow.

> [!question]- Interviewer follow-ups
>
> **Does chunksize guarantee the process stays within memory?** No. Row width, parser buffers, intermediate group tables and the number of distinct accounts all matter. The retained state is proportional to the number of accounts.
>
> **Can I deduplicate independently inside each chunk?** A duplicate can appear in another chunk. Partition by the deduplication key or use external state before computing totals.
>
> **What would you push into SQL?** Filter, group and calculate SUM and COUNT of non-null amounts near the source. Check key normalization, null handling, numeric types and snapshot consistency against the same fixture.

> [!hint]- Quick revision
>
> Combine additive state, then derive the mean. Test unequal chunk sizes, all-null groups and unbounded key counts.
>
> **Search terms** · read_csv chunksize, partial aggregation, weighted mean, high cardinality, SQL pushdown
>
> [pandas read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)
>
> [SQL lesson · Reading and Reporting Patterns](<../../../SQL and PostgreSQL Engineering/07 SQL Query Patterns/07.01 - SQL and PostgreSQL Engineering - Reading and Reporting Patterns.md>)
>
> [Related question PY-048](<09 - Python NumPy and pandas.md#py-048>) · [Return to ranked index](<00 - Python Interview Index.md>)
