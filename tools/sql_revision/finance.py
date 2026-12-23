"""Exercise the chapters' own transactions, with independent negative controls."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
import os
import secrets
import subprocess
import time


@contextmanager
def holding(ctx, sql):
    """Run a prefix and hold its locks until the observer confirms contention."""
    exe = ctx.bin/('psql.exe' if os.name=='nt' else 'psql')
    with subprocess.Popen([exe,'-XqAt','-v','ON_ERROR_STOP=1'], env=ctx.env(),
                          cwd=ctx.tmp, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT,encoding='utf8') as proc:
        try:
            # 21.06 can set its application name before BEGIN. Wait for this
            # connection's final statement, not an idle gap in the prefix.
            marker = 'holder_ready_' + secrets.token_hex(10)
            proc.stdin.write(sql + "\nSET LOCAL application_name='holder';\n"
                             f"SELECT 1 AS {marker};\n")
            proc.stdin.flush()
            for _ in range(100):
                pid = ctx.query("SELECT pid FROM pg_stat_activity WHERE datname=current_database() "
                                "AND application_name='holder' AND state='idle in transaction' "
                                f"AND strpos(query,'{marker}')>0").strip()
                if pid and pid.isdigit():
                    yield pid
                    proc.stdin.write("COMMIT;\n")
                    proc.stdin.flush()
                    break
                if proc.poll() is not None:
                    raise RuntimeError(proc.stdout.read()[-600:])
                time.sleep(.03)
            else:
                raise RuntimeError('No holding transaction')
        finally:
            try:
                output, _ = proc.communicate(timeout=10)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.communicate()
                raise
        if proc.returncode:
            raise RuntimeError('Holder failed to commit: ' + output[-600:])


def contend(ctx, first, second, observer=None):
    with ThreadPoolExecutor(1) as pool:
        with holding(ctx,first) as pid:
            worker = pool.submit(ctx.query,"SET application_name='contender';\n"+second)
            for _ in range(100):
                other = ctx.query("SELECT pid FROM pg_stat_activity WHERE "
                    f"datname=current_database() AND application_name='contender' "
                    f"AND {pid}=ANY(pg_blocking_pids(pid))").strip()
                if other:
                    if observer:
                        observer(pid,other)
                    break
                if worker.done():
                    raise AssertionError('Lost serialization: '+worker.result())
                time.sleep(.03)
            else:
                raise AssertionError('Expected an observed lock wait')
        return worker.result()


def mandates(ctx):
    _, generate, cancel = ctx.blocks('10.06')
    generate = generate[generate.index('BEGIN;'):]
    cancel = cancel[cancel.rindex('BEGIN;'):]
    # Run cancellation-first before generation-first. The last schedule must
    # leave exactly the original February cancellation for the remaining story.
    for first, second, expected in [(cancel,generate,'unknown'),
                                    (generate,cancel,'unknown,cancelled')]:
        ctx.query("DELETE FROM fin.bill WHERE mandate_id='M9' AND period_start='2025-02-01';"
                  "UPDATE fin.mandate SET cancelled_at=NULL WHERE id='M9';")
        # Hold the first transaction after its write and before commit.
        contend(ctx,first.split('COMMIT;')[0],second)
        actual = ctx.query("SELECT string_agg(state,',' ORDER BY period_start) "
                           "FROM fin.bill WHERE mandate_id='M9'").strip()
        ctx.check(actual==expected,'10.06 serialized catch-up: '+expected)
    _billing_state(ctx)


def _billing_state(ctx):
    rows = ctx.query("""
        SELECT b.period_start,b.units,b.state,d.request_key,
               m.cancelled_at=timestamptz '2025-02-01 00:05+05:30'
        FROM fin.bill b JOIN fin.mandate m ON m.id=b.mandate_id
        LEFT JOIN fin.dispatch d USING (mandate_id,period_start)
        WHERE b.mandate_id='M9' ORDER BY b.period_start;
    """).splitlines()
    ctx.check(rows == ['2025-01-01|25000|unknown|jan-1|t',
                       '2025-02-01|25000|cancelled||t'],
              '10.06 January remains unknown, February cancelled without a dispatch')


def ledger_wait(ctx):
    example, observe = ctx.blocks('10.14','postgresql')
    a,b = example.split('-- B has its own connection')
    ctx.query(a.split('-- A leaves')[0])

    def inspect(first,second):
        result = ctx.query(observe.replace('$1', first).replace('$2', second))
        ctx.check('|Lock|' in result and '|t\n0' in result, '10.14 other writer blocked, no dirty reads')

    contend(ctx,'BEGIN;'+a.split('BEGIN;')[1], b, inspect)
    ctx.check(ctx.query("SELECT units FROM tile;").strip()=='112000','10.14 both commits counted')


def notes(ctx):
    parts = ctx.blocks('11.12')
    rows = ctx.query('\n'.join(parts[:4])).splitlines()
    ctx.check(rows == [
        'F1|T2|20||249.00|', 'F1|2|1|9920.00', 'F2|2|2|14900.00',
        '0', 'T1', 'T2', 'N7-501-v1|AST|2|60|14900.00', 'T2|20|20|249.00|248.50|-10.00'
    ], '11.12 F1 mismatch, missing dated symbol suppresses both F2 rows, restored note and F3 delta')
    issue = parts[4]
    for change in ["DELETE FROM broker.h_f3 WHERE trade_ref='T1';",
                   "UPDATE broker.h_f3 SET price=248 WHERE trade_ref='T2';",
                   "INSERT INTO broker.h_f3 VALUES ('T3','V71',1,248);"]:
        try:
            ctx.query(issue.replace('DO $$',change+'\nDO $$',1))
        except RuntimeError as err:
            ctx.check('unapproved amendment' in str(err),'11.12 rejected '+change)
        else:
            raise AssertionError('Published an unapproved amendment')
    # Wait inside the original publication, between the two statements.
    needle = 'INSERT INTO broker.h_note_line'
    ctx.check(issue.count(needle)==1,'11.12 publication test seam')
    paused = issue.replace(needle,'PERFORM pg_advisory_xact_lock(71112);\n '+needle)
    with ThreadPoolExecutor(1) as pool:
        with holding(ctx, 'BEGIN; SELECT pg_advisory_xact_lock(71112);') as pid:
            worker = pool.submit(ctx.query, paused)
            for _ in range(100):
                if ctx.query(f"SELECT 1 FROM pg_stat_activity WHERE {pid}=ANY(pg_blocking_pids(pid))").strip():
                    break
                if worker.done():
                    raise AssertionError(worker.result())
                time.sleep(.03)
            else:
                raise AssertionError('Header pause missed')
            ctx.query("UPDATE broker.h_f3 SET price=248 WHERE trade_ref='T2'")
        worker.result()
    actual = ctx.query("SELECT version_no,shares,gross FROM broker.h_totals ORDER BY 1").splitlines()
    ctx.check(actual==['1|60|14900.00','2|60|14890.00'],'11.12 approved terms survive concurrent edit')
    rows = ctx.query("UPDATE broker.h_f3 SET price=248.50 WHERE trade_ref='T2';\n"+parts[5]).splitlines()
    ctx.check(rows == [
        '9001|60|||missing bank', '9001||||missing movements',
        '9001|2|60|14890.00|60|0|14900.00|10.00|15100.00|both sources present',
        '9001|2|60|14890.00|60|0|14890.00|0.00|15110.00|both sources present',
    ], '11.12 missing evidence stays visible, only bank credit raises spendable cash')


def close(ctx, rows):
    ctx.check(rows[:4] == ['C1|P1|UT1|60000|98000', 'C1|P2|UT2|38000|98000',
                          'C2|P2|UT2|12000|12000', 'R1|T1|30000|confirmed|RF1|-30000'],
              '10.18 bank references and payout allocations trace each original claim')
    ctx.check('INR|51000|51000|0' in rows and 'bank|21000|0' in rows
              and 'recover_m1|30000|0' in rows and 'funding|0|49000' in rows and 'fee|0|2000' in rows,
              '10.18 January trial balance and individual nonzero positions')
    ctx.check(rows[-11:] == [
        'C3|unexpected', '0', 'C3|60000||30000|0|1', '0',
        'C3|60000|60000|30000|30000|1', 'C3|S3|IN3|60000',
        'peak-1|C3|30000|held', '0', 'bank|81000', 'due_m1|-30000', 'recover_m1|0',
    ], '10.18 one receivable offset, no early or duplicate hold, one unrelated open bill')
    ctx.check(ctx.query("SELECT count(*) FROM fin.book WHERE ref IN ('C3','S3','offset-C3');").strip() == '0',
              '10.18 February simulation rolls back')
    _billing_state(ctx)


def run(ctx):
    for domain in ('10','11'):
        for chapter in range(1,19):
            k = f'{domain}.{chapter:02d}'
            sql = ctx.blocks(k)
            ctx.check(bool(sql), k+' SQL present')
            if k=='11.12':
                notes(ctx)
                continue
            out = ctx.query('\n'.join(sql))
            rows = out.splitlines()
            if k=='10.06':
                _billing_state(ctx)
                mandates(ctx)
            if k=='10.14':
                ledger_wait(ctx)
            if k=='10.18':
                close(ctx, rows)
            if k=='11.10':
                ctx.check(rows[-3:] == ['2025-02-05 16:00:00|45|15|14900.00',
                                        '2025-02-06 16:00:00|45|15|14900.00',
                                        '9001|60|0|14900.00|15'],
                          '11.10 partial custody survives two closes before late delivery')
            if k=='11.17':
                ctx.check(rows[:2] == ['A|9001|40|9920.00|60|40|20|restricted',
                                       'B|9001|60|14900.00|60|40|0|quantity reconciled'],
                          '11.17 delayed trade separates the two observation boundaries')
                ctx.check(rows[-7:] == ['60|60|13860.00','0','1|0|','1',
                                        '65|0.00|1230.00|1','2',
                                        '2|65|60|15110.00|1230.00|13880.00|0'],
                          '11.17 stale publication refused, new execution applied once before release')
            if k=='11.18':
                for row in ('9001|accepted|reconcile|t|f','0|0|incomplete','1|1|agrees',
                            '2|2|incomplete','45|reserved|1000.00|1000.00',
                            '46|reserved|1000.00|1000.00','44|restricted|2000.00|200.00'):
                    ctx.check(row in out.splitlines(),'11.18 '+row)
    for statement in ('UPDATE broker.hold SET reserved=26000',
                      'UPDATE broker.obligation SET amount=14901'):
        out = ctx.query('BEGIN; '+statement+' WHERE order_id=9001; '
                        'SELECT local_agreement FROM broker.review_9001; ROLLBACK;')
        ctx.check(out.strip()=='f','11.18 disagreement: '+statement)
    for bad in ("'bank','bad',9001,now(),1,0","'custody','bad',9001,now(),0,1"):
        ctx.query("DO $$ BEGIN INSERT INTO broker.h_leg VALUES ("+bad+");"
                  " RAISE EXCEPTION 'accepted wrong source'; EXCEPTION WHEN check_violation "
                  "THEN NULL; END $$;")
        ctx.check(True,'11.10 rejected '+bad)
    # Exercise populated ordinary numeric columns, including every D4 amount.
    out = ctx.query("""
    CREATE TEMP TABLE checked(field text);
    DO $$
    DECLARE c record; n bigint;
    BEGIN
      FOR c IN SELECT table_name,column_name FROM information_schema.columns
       JOIN information_schema.tables USING(table_catalog,table_schema,table_name)
       WHERE table_schema='broker' AND table_type='BASE TABLE'
         AND data_type='numeric' AND is_generated='NEVER'
      LOOP
        BEGIN
          EXECUTE format('UPDATE broker.%I SET %I=''NaN'' WHERE ctid =
            (SELECT ctid FROM broker.%I LIMIT 1)',c.table_name,c.column_name,c.table_name);
          GET DIAGNOSTICS n = ROW_COUNT;
          IF n>0 THEN RAISE EXCEPTION 'accepted NaN in %.%',c.table_name,c.column_name; END IF;
        EXCEPTION WHEN check_violation THEN
          INSERT INTO checked VALUES(c.table_name||'.'||c.column_name);
        END;
      END LOOP;
    END $$;
    SELECT field FROM checked ORDER BY field;
    """).splitlines()
    ctx.check({'d4_account.free_before_unknown','d4_binding.limit_price','d4_admission.amount'} <= set(out),
              f'11.18 NaN rejected in {len(out)} populated broker columns')
