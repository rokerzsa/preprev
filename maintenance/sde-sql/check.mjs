import { PGlite } from '@electric-sql/pglite';
import { readFile, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const db = new PGlite();
const rows = async sql => (await db.query(sql, [], { rowMode: 'array' })).rows;
const folder = new URL('../../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/', import.meta.url);
const blocks = new Map();
for (const file of await readdir(folder)) {
  if (!file.endsWith('.md') || file.startsWith('00 ')) continue;
  const note = (await readFile(new URL(file, folder), 'utf8')).replaceAll('\r','');
  for (const section of note.split(/^## SQL-\d+$/m).slice(1)) {
    const rank = Number(section.match(/\*Rank (\d+) ·/)[1]);
    const code = [...section.replace(/^> ?/gm,'').matchAll(/~~~sql\n([\s\S]*?)\n~~~/g)];
    assert(!blocks.has(rank));
    if (code.length) blocks.set(rank, code.map(m=>m[1]));
  }
}
const sample = (rank, block = 0) => {
  assert(blocks.has(rank), 'Missing SQL at rank '+rank);
  assert(blocks.get(rank)[block], 'Missing SQL block '+block+' at rank '+rank);
  return blocks.get(rank)[block];
};
const plan = async sql => (await db.exec(sql)).at(-1).rows.map(r=>r['QUERY PLAN']).join('\n');
try {
  console.log(await rows('SHOW server_version'));
  const index = await readFile(new URL('00 - SQL Interview Index.md', folder), 'utf8');
  const [setup, transactions] = [...index.replaceAll('\r','').replace(/^> ?/gm,'')
    .matchAll(/~~~sql\n([\s\S]*?)\n~~~/g)].map(m=>m[1]);
  assert.equal(setup,(await readFile(new URL('fixture.sql', import.meta.url), 'utf8')).replaceAll('\r','').trim());
  assert.equal(transactions,(await readFile(new URL('transactions.sql', import.meta.url), 'utf8')).replaceAll('\r','').trim());
  await db.exec(setup);
  await db.exec(transactions);
  assert.deepEqual(await rows('SELECT id,balance FROM accounts ORDER BY id'), [[1,100],[2,20]]);
  assert.deepEqual(await rows('SELECT id FROM orders ORDER BY total DESC, id LIMIT 2'), [[10],[11]]);
  assert.deepEqual(await rows('SELECT id FROM customers WHERE NOT EXISTS (SELECT 1 FROM orders WHERE customer_id=customers.id)'), [[3]]);
  assert.deepEqual(await rows('SELECT id FROM customers WHERE id NOT IN (SELECT customer_id FROM orders)'), []);
  assert.deepEqual(await rows('SELECT order_id FROM payments GROUP BY order_id HAVING count(*) > 1'), [[10]]);
  console.log('SQL fixture passed ties, missing matches, nulls and multiple payments.');
  assert.deepEqual(await rows(sample(1)), [[1,'Ada',2],[2,'Ben',1],[3,'Cora',0],[4,'Ada',0]]);
  assert.deepEqual(await rows(sample(2)), [[1,12],[2,14],[4,16]]);
  const tiny = await plan(sample(3));
  console.log(tiny);
  assert.match(tiny, /Seq Scan on orders/);
  assert.deepEqual(await rows(sample(4)), [[3]]);
  assert.deepEqual(await rows(sample(5)), [[13,80,3,3,2],[15,80,4,3,2]]);
  assert.deepEqual(await rows(sample(6)), [[1,2,200]]);
  // SUM of bigint is numeric. Preserve the driver's exact decimal string.
  assert.deepEqual(await rows(sample(7)), [[430,'360']]);
  assert.deepEqual(await rows('SELECT SUM(o.total), SUM(DISTINCT o.total) FROM orders o LEFT JOIN payments p ON p.order_id=o.id'), [[530,250]]);
  const analyzed = await plan(sample(8));
  console.log(analyzed);
  assert.match(analyzed, /rows=3 .*actual .*rows=3(?:\.00)? loops=1/);
  assert.match(analyzed, /Rows Removed by Filter: 4/);
  const balances = 'SELECT balance FROM accounts ORDER BY id';
  await db.exec('DELETE FROM accounts WHERE id=2');
  await assert.rejects(db.exec(sample(9)), /Recipient missing/);
  assert.deepEqual(await rows(balances), [[100]]);
  await db.exec('INSERT INTO accounts(id,balance) VALUES(2,20)');
  assert.deepEqual(await rows(balances), [[100],[20]]);
  await db.exec(sample(9));
  assert.deepEqual(await rows(balances), [[70],[50]]);
  await db.exec('UPDATE accounts SET balance=10 WHERE id=1');
  await assert.rejects(db.exec(sample(9)), /Debit rejected/);
  assert.deepEqual(await rows(balances), [[10],[50]]);
  assert.deepEqual(await rows(sample(10)), [['A',0]]);
  assert.deepEqual(await rows(sample(10)), []);
  await db.exec(`BEGIN;
    INSERT INTO customers SELECT n, 'Customer '||n FROM generate_series(5,1000) n;
    INSERT INTO orders SELECT n, 1+n%1000, date '2026-02-01'+(n%28), 'paid', n%200
    FROM generate_series(100,100099) n;
    ANALYZE orders;`);
  const large = await plan(sample(3).slice(sample(3).indexOf('EXPLAIN')));
  console.log(large);
  assert.match(large,/Index (Only )?Scan using customer_orders/);
  assert.doesNotMatch(large,/Sort/);
  await db.exec('ROLLBACK');
  // Restore physical table size and statistics after the large-plan experiment.
  await db.exec('VACUUM FULL ANALYZE orders');
  assert.deepEqual(await rows(sample(11)), [[7,6,3,430]]);
  assert.deepEqual(await rows(sample(11).replace('FROM orders;', 'FROM orders WHERE false;')), [[0,0,0,null]]);
  assert.deepEqual(await rows(sample(11).replace('FROM orders;', 'FROM orders WHERE id=16;')), [[1,1,1,0]]);
  await db.exec(sample(12));
  await db.exec("INSERT INTO shop_customers VALUES (1,'a@example.org'); INSERT INTO shop_orders VALUES (10,'A',NULL),(11,'B',1)");
  await assert.rejects(db.exec("INSERT INTO shop_orders VALUES (12,'C',99)"), {code:'23503'});
  await assert.rejects(db.exec("INSERT INTO shop_orders VALUES (12,'A',1)"), {code:'23505'});
  await db.exec("INSERT INTO shop_lines VALUES (10,1,'book',1,100),(11,1,'book',1,100)");
  for (const [line,qty,code] of [[1,1,'23505'],[2,0,'23514'],[2,'NULL','23502']]) {
    await assert.rejects(db.exec(`INSERT INTO shop_lines VALUES (10,${line},'book',${qty},100)`), {code});
  }
  const topRows = [[1,10,100],[1,11,100],[2,13,80],[2,14,20],[4,16,0]];
  assert.deepEqual(await rows(sample(13)), topRows);
  assert.deepEqual(await rows(sample(13).replace('WHERE pos', 'WHERE tier')), topRows.toSpliced(2,0,[1,12,50]));
  assert.deepEqual(await rows(sample(14)), [[1],[2]]);
  assert.deepEqual(await rows("SELECT c.id FROM customers c JOIN orders o ON c.id=o.customer_id WHERE o.status='paid' ORDER BY c.id"), [[1],[1],[2]]);
  const snapshots = await db.exec(sample(15));
  assert.deepEqual(snapshots.flatMap(s=>s.rows.map(x=>x.status)), ['pending','pending']);
  await db.exec(sample(16));
  await db.exec(`INSERT INTO buyers VALUES(1,'a@example.org');
    INSERT INTO products VALUES(7,'Book',100);
    INSERT INTO sales VALUES(10,1);
    INSERT INTO sale_lines VALUES(10,1,7,100);
    UPDATE products SET current_price=120 WHERE id=7`);
  assert.deepEqual(await rows('SELECT sold_price,current_price FROM sale_lines JOIN products ON products.id=product_id'), [[100,120]]);
  console.log(await plan(sample(17)));
  assert.deepEqual(await rows(sample(17).split('EXPLAIN ')[1]), [[11]]);
  assert.deepEqual(await rows(sample(18)), [[1,200,1,'0.67'],[2,80,0,'0.50'],[4,0,1,'0.00']]);
  assert.deepEqual((await rows(sample(19))).map(x=>[x[0],x[3],x[4]]),
    [[10,100,100],[11,330,200],[12,330,250],[13,330,330],[14,430,350],[15,430,430],[16,430,430]]);
  const recent = 'SELECT id FROM orders ORDER BY ordered_on DESC,id DESC LIMIT 2';
  assert.deepEqual(await rows(recent), [[16],[15]]);
  await db.exec("BEGIN; INSERT INTO orders VALUES (17,1,'2026-01-04','paid',99)");
  assert.deepEqual(await rows(recent+' OFFSET 2'), [[15],[14]]);
  assert.deepEqual((await rows(sample(20))).map(x=>x[0]), [14,13]);
  await db.exec('ROLLBACK');
  const locked = await db.exec(sample(21));
  assert.deepEqual(locked[1].rows.map(row=>row.id), [1,2]);
  const above = [[10,100],[11,100],[13,80],[15,80]];
  assert.deepEqual(await rows(sample(22)), above);
  assert.deepEqual(await rows('SELECT id,total FROM orders WHERE total > (SELECT AVG(total) FROM orders) ORDER BY id'), above);
  assert.deepEqual(await rows('SELECT id,total FROM (SELECT id,total,AVG(total) OVER () AS mean FROM orders) x WHERE total > mean ORDER BY id'), above);
  await db.exec(`CREATE TABLE contacts(id int PRIMARY KEY, email text NOT NULL);
    CREATE TABLE purchases(id int PRIMARY KEY, contact_id int REFERENCES contacts);
    INSERT INTO contacts VALUES(2,'a@example.org'),(5,'a@example.org'),(7,'b@example.org');
    INSERT INTO purchases VALUES(1,2),(2,5),(3,7)`);
  // The lesson creates temporary tables that shadow the additional test fixture.
  const worked = await db.exec(sample(23));
  assert.deepEqual(worked.flatMap(s=>s.rows), [{old_id:5,keep_id:2}]);
  assert.deepEqual(await rows('SELECT * FROM purchases ORDER BY id'), [[10,2],[11,7]]);
  await assert.rejects(db.exec("INSERT INTO contacts VALUES(8,'ada@example.test')"), {code:'23505'});
  await db.exec('DROP TABLE pg_temp.purchases, pg_temp.contacts');
  const merge = await db.exec(sample(23).slice(sample(23).indexOf('BEGIN;')));
  assert.deepEqual(merge.flatMap(s=>s.rows), [{old_id:5,keep_id:2}]);
  assert.deepEqual(await rows('SELECT * FROM purchases ORDER BY id'), [[1,2],[2,2],[3,7]]);
  assert.deepEqual(await rows('SELECT id FROM contacts ORDER BY id'), [[2],[7]]);
  await assert.rejects(db.exec("INSERT INTO contacts VALUES(8,'a@example.org')"), {code:'23505'});
  assert.deepEqual(await rows(sample(24)), [[2,4,4,6,12]]);
  assert.deepEqual(await rows(sample(25)), [[1,10,null],[1,11,1],[1,12,0],[2,13,null],[2,14,1],[4,16,null]]);
  await db.exec(`BEGIN;
    CREATE INDEX order_date ON orders(ordered_on);
    INSERT INTO orders VALUES (17,1,'2025-12-31','paid',5),(18,1,'2026-01-31','paid',5),(19,1,'2026-02-01','paid',5)`);
  assert.deepEqual(await rows(sample(26)), [10,11,12,13,14,15,16,18].map(id=>[id]));
  const extract = 'SELECT id FROM orders WHERE EXTRACT(year FROM ordered_on)=2026 AND EXTRACT(month FROM ordered_on)=1 ORDER BY id';
  assert.deepEqual(await rows(extract), await rows(sample(26)));
  for (const sql of [extract,sample(26)]) console.log(await plan('EXPLAIN (ANALYZE, BUFFERS) '+sql));
  await db.exec('ROLLBACK; UPDATE accounts SET balance=100 WHERE id=1');
  assert.deepEqual(await rows(sample(27)), [[70,5]]);
  assert.deepEqual(await rows(sample(27)), []);
  await db.exec(sample(28));
  await db.exec(`CREATE TABLE stage_audit(op text);
    CREATE FUNCTION record_stage() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN INSERT INTO stage_audit VALUES(TG_OP); RETURN NULL; END $$;
    CREATE TRIGGER del AFTER DELETE ON stage_rows FOR EACH ROW EXECUTE FUNCTION record_stage();
    CREATE TRIGGER trunc AFTER TRUNCATE ON stage_rows EXECUTE FUNCTION record_stage()`);
  await assert.rejects(db.exec('TRUNCATE stage_rows'), {code:'0A000'});
  const stage = await db.exec(sample(28, 1));
  assert.deepEqual(stage.flatMap(s=>s.rows.map(row=>Object.values(row)[0])), [1,0,null]);
  assert.deepEqual(await rows('SELECT * FROM stage_rows ORDER BY id'), [[1],[2]]);
  assert.deepEqual(await rows('SELECT * FROM stage_links'), [[2]]);
  assert.deepEqual(await rows('SELECT * FROM stage_audit'), []);
  for (const [sql,op] of [['DELETE FROM stage_rows WHERE id=1','DELETE'],['TRUNCATE stage_links,stage_rows','TRUNCATE']]) {
    await db.exec('BEGIN; '+sql);
    assert.deepEqual(await rows('SELECT * FROM stage_audit'), [[op]]);
    await db.exec('ROLLBACK');
  }
  for (const [operator,ids] of [['INTERSECT',[1]],['UNION',[1,2,4]],['UNION ALL',[1,1,1,2,4]],['EXCEPT',[2]]]) {
    assert.deepEqual(await rows(sample(29).replace('INTERSECT',operator)),ids.map(id=>[id]));
  }
  const daily = await db.exec(sample(30));
  assert.deepEqual(daily.at(-1).rows.map(row=>row.revenue), [100,180,80]);
  await db.exec("BEGIN; UPDATE orders SET status='paid' WHERE id=12");
  const jan2 = "SELECT revenue FROM daily_paid WHERE ordered_on=DATE '2026-01-02'";
  assert.deepEqual(await rows(jan2), [[180]]);
  await db.exec('REFRESH MATERIALIZED VIEW daily_paid');
  assert.deepEqual(await rows(jan2), [[230]]);
  await db.exec('ROLLBACK');
  console.log(await plan(sample(31)));
  const indexOnly = sample(31).slice(sample(31).indexOf('EXPLAIN'));
  await db.exec('VACUUM ANALYZE orders');
  await db.exec('BEGIN; SET LOCAL enable_seqscan=off; SET LOCAL enable_bitmapscan=off');
  const clean = await plan(indexOnly);
  assert.match(clean,/Index Only Scan using order_amounts/);
  assert.match(clean,/Heap Fetches: 0/);
  await db.exec('UPDATE orders SET total=total+1 WHERE id=10');
  const dirty = await plan(indexOnly);
  assert.match(dirty,/Heap Fetches: [1-9]/);
  console.log(clean,dirty);
  await db.exec('ROLLBACK');
  const versions = (await db.exec(sample(32))).flatMap(s=>s.rows);
  assert.deepEqual(versions.map(x=>x.status),['pending','paid']);
  assert.notEqual(versions[0].ctid,versions[1].ctid);
  const streaks = async () => (await rows(sample(33))).map(x=>[x[0],x[3]]);
  assert.deepEqual(await streaks(), [[1,2],[2,2],[4,1]]);
  await db.exec("BEGIN; INSERT INTO orders VALUES (17,1,'2026-01-04','paid',99)");
  assert.deepEqual(await streaks(), [[1,2],[1,1],[2,2],[4,1]]);
  await db.exec('ROLLBACK');
  const [employees,recursive] = sample(34).split('WITH RECURSIVE');
  await db.exec(employees);
  assert.deepEqual(await rows('WITH RECURSIVE'+recursive),[[2,1],[3,1],[4,2]]);
  await db.exec('UPDATE employees SET manager_id=4 WHERE id=1');
  assert.deepEqual(await rows('WITH RECURSIVE'+recursive),[[2,1],[3,1],[4,2]]);
  assert.deepEqual(await rows(sample(35)),[[1,12],[2,14],[3,null],[4,16]]);
  const pruning = await plan(sample(36));
  assert.match(pruning,/orders_feb/);
  assert.doesNotMatch(pruning,/orders_jan/);
  assert.deepEqual(await rows('SELECT id,tableoid::regclass::text FROM monthly_orders ORDER BY id'),[[1,'orders_jan'],[2,'orders_feb']]);
  await db.exec("TRUNCATE monthly_orders");
  await db.exec("INSERT INTO monthly_orders VALUES(1,'2026-01-31',10),(1,'2026-02-01',20)");
  assert.deepEqual(await rows('SELECT tableoid::regclass::text FROM monthly_orders ORDER BY ordered_on'),[['orders_jan'],['orders_feb']]);
  await assert.rejects(db.exec("INSERT INTO monthly_orders VALUES(2,'2026-03-01',30)"),{code:'23514'});
  assert.deepEqual((await db.exec(sample(37))).at(-1).rows,[{id:1}]);
  const replay = sample(37).slice(sample(37).indexOf('INSERT INTO'));
  assert.deepEqual(await rows(replay),[]);
  assert.deepEqual(await rows(replay.replace("'book'","'pen'")),[]);
  assert.deepEqual(await rows('SELECT id,item FROM accepted_orders'),[[1,'book']]);
  const joined = await plan(sample(38));
  console.log(joined);
  assert.match(joined,/actual .*rows=6(?:\.00)? loops=1/);
  assert.deepEqual(await rows(sample(39)),[['paid',360],['pending',50]]);
  await assert.rejects(rows(sample(39).replace('total > 0','gross >= 50')),{code:'42703'});
  assert.deepEqual(await rows(sample(40)),[[1,1]]);
  assert.deepEqual(await rows(sample(40)),[[2,1]]);
  assert.deepEqual(await rows(sample(40)),[]);
  await db.exec("UPDATE jobs SET lease_until=now()-interval '1 second' WHERE id=1");
  assert.deepEqual(await rows(sample(40)),[[1,2]]);
  assert.deepEqual(await rows("UPDATE jobs SET status='done' WHERE id=1 AND generation=1 AND status='running' RETURNING id"),[]);
  await db.exec(sample(41));
  await db.exec("BEGIN; UPDATE orders SET status='paid' WHERE id=12; UPDATE orders SET status='paid' WHERE id=12");
  assert.deepEqual(await rows('SELECT order_id,before_status,after_status FROM status_history'),[[12,'pending','paid']]);
  await db.exec('ROLLBACK');
  assert.deepEqual(await rows('SELECT * FROM status_history'),[]);
  const pending = sample(42).split('EXPLAIN ')[1];
  console.log(await plan(sample(42)));
  assert.deepEqual(await rows(pending),[[12],[16]]);
  await db.exec("BEGIN; UPDATE orders SET status='paid' WHERE id=12");
  assert.deepEqual(await rows(pending),[[16]]);
  await db.exec('ROLLBACK');
  await db.exec(sample(43));
  assert.deepEqual(await rows("SELECT channel, count(*) FROM orders GROUP BY channel"),[['web',7]]);
  await db.exec("BEGIN; INSERT INTO orders(id,customer_id,ordered_on,status,total) VALUES (17,1,'2026-01-04','paid',99)");
  assert.deepEqual(await rows('SELECT channel FROM orders WHERE id=17'),[['web']]);
  await db.exec('ROLLBACK');
  await assert.rejects(db.exec('UPDATE orders SET channel=null WHERE id=12'),{code:'23502'});
  assert.deepEqual((await rows(sample(44))).map(row=>row[1]),[100,180,80,0,0]);
  for (const [key,expected] of [['NULL::int',[1,80,80,80]],['4',[1,0,0,0]],['3',[0,null,0,null]]]) {
    const result = (await rows(sample(45).replace('NULL::int',key)))[0];
    assert.deepEqual(result.map(x=>x==null?null:Number(x)),expected);
  }
  const [required,candidates] = sample(46).split('WITH candidates');
  await db.exec(required);
  assert.deepEqual(await rows('WITH candidates'+candidates),[[1]]);
  await db.exec("INSERT INTO required VALUES ('cancelled')");
  assert.deepEqual(await rows('WITH candidates'+candidates),[]);
  await db.exec("DELETE FROM required");
  assert.deepEqual(await rows('WITH candidates'+candidates),[[1],[2],[4]]);
  const steps = sample(47).replace(/^--.*$/gm,'').split(';').map(x=>x.trim()).filter(Boolean);
  for (const [index,step] of steps.entries()) {
    if (index === 3) await assert.rejects(db.exec(step),{code:'23514'});
    else await db.exec(step);
  }
  assert.deepEqual(await rows('SELECT * FROM incoming ORDER BY id'),[[1,2],[3,4]]);
  await db.exec(sample(48));
  assert.deepEqual(await rows('SELECT * FROM tenant_orders ORDER BY 1,2'), [[1,7],[2,7],[2,8]]);
  const tenant = sample(48).slice(sample(48).indexOf('SELECT'));
  assert.deepEqual(await rows(tenant),[[7,1]]);
  assert.deepEqual(await rows(tenant.replace('USING (tenant_id, order_id)','USING (order_id)')),[[7,1],[7,2]]);
  await assert.rejects(db.exec('INSERT INTO tenant_lines VALUES(1,8,1)'),{code:'23503'});
  // Run the published distribution and a second, larger skew. Each sample rolls back.
  for (const [end,expected] of [[6000,5003],[11000,10003]]) {
    const batch = sample(49).replace('generate_series(1001, 6000)', 'generate_series(1001, '+end+')');
    const plans = (await db.exec(batch)).filter(x=>x.rows.length).map(x=>x.rows[0]['QUERY PLAN']);
    assert.equal(plans.length,4);
    console.log(plans);
    for (const [i,plan] of plans.entries()) {
      const match = plan.match(/actual .*rows=(\d+)(?:\.00)? loops=1/);
      assert(match,plan);
      assert.equal(Number(match[1]),i%2 ? 2 : expected);
    }
  }
  await db.exec(sample(50));
  assert.deepEqual(await rows(sample(50).slice(sample(50).indexOf('SELECT'))),[['shirt',1200]]);
  await assert.rejects(db.exec("INSERT INTO catalog VALUES('bad',10,'[]')"),{code:'23514'});
  assert.equal(blocks.size,50);
  console.log('SQL ranks 1-50 passed');
} finally {
  await db.close();
}
