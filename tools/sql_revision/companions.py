"""Handbook and diagnostic fixtures, live maintenance, release checks."""
from concurrent.futures import ThreadPoolExecutor
import re
import time

from finance import holding

# These chapters use independent table sketches and positional bindings.
FIXTURE = """
create schema shop; create table shop.orders(id int);
create table bank_observation(piece_id text,bank_account text,bank_ref text,paise int,run_id int,state text);
insert into bank_observation values ('H1','X','A',60000,1,'settled'),('H1','X','B',60000,1,'settled'),('H1','X','B',60000,1,'settled'),('H2','X','C',38000,1,'settled');
create table intake(command_id int,session_id int);create table order_event(command_id int,session_id int,seen_at timestamp,kind text);
create table message(id int,room_id int,revision int,removed_at timestamp);
insert into message values(1,1,1,null);
create table search_projection(room_id int,message_id int,revision int,visible boolean);
create table expected(order_id int,line_no int,product_id int,qty int,unit_paise int);
create table restored(like expected);
insert into expected values(81,1,3,1,50000),(82,1,4,1,50000);
insert into restored values(81,1,4,1,50000),(82,1,3,1,50000);
create table purchase(id bigint,placed_at timestamp,status text,customer_id int,total_paise int);
create table receipt(customer_id int,issued_at timestamp,id bigint,gross_paise int);
create table ticket(id int,merchant_id bigint,body text);
create table purchase_line(purchase_id bigint,line_no int,title_at_sale text,qty int);
create table outbox(id int,state text,available_at timestamp,claim_token int,lease_until timestamp,operation_id int);
create table east_log(order_id int,version int,kind text,payload jsonb);
create table west_log(like east_log);
create table confirmed_provider_effect(provider text,effect_id int,currency text,amount_minor int);
create table restored_effect(like confirmed_provider_effect);
create table room_load(owner_group text,reads_per_minute int,writes_per_minute int);
create table seller_copy(seller_id int,order_id int,revision int,state text,removed boolean,primary key(seller_id,order_id));
create table verified_requirements(room_id int,required_epoch bigint);
create table applied_policy(room_id int,applied_epoch bigint);
create table shipment_line(order_id int,line_no int,units int,state text);
create table journal_line(journal_id int,currency text,signed_minor int);
create table effective_execution(order_id int,qty int,price_paise int);
create table broker_order(id int,qty int,account_id int);
create table room_stream(room_id int,last_position bigint);
create table writer_gate(tenant_id int,epoch int,accepting bool);
insert into writer_gate values(42,4,true);
create table stock(sku_id int,available int); insert into stock values(1,1);
create table store(id int);insert into store values(1);
create table desk(id int,store_id int,is_open bool);insert into desk values(1,1,true),(2,1,true);
create table room_message(id int,room_id int, body text);
create table delivery_outbox(event_id int,message_id int,kind text,created_at timestamp);
create table accepted_sale(merchant_id int,business_day date,gross_paise int);
create table search_state(message_id int primary key, revision int,visible bool);
insert into intake values (1,1),(2,1),(3,1);
insert into order_event values (2,1,'2025-01-01','send_started'),(3,1,'2025-01-01','venue_ack');
insert into outbox values (1,'ready',now()-interval '1 hour',null,null,71),
                          (2,'sending',now()-interval '1 hour',8,now()-interval '1 minute',72);
insert into east_log values (81,11,'ship','{}'),(82,12,'dispatch','{}');
insert into west_log values (81,11,'cancel','{}');
insert into confirmed_provider_effect values ('P',71,'INR',60000),('P',72,'INR',38000);
insert into restored_effect values ('P',71,'INR',59000),('P',73,'INR',39000);
insert into room_load select 'A',1,case when n=1 then 8001 else 1 end from generate_series(1,1000) n;
insert into room_load select 'B',1,1 from generate_series(1,1000);
insert into verified_requirements values (7,8),(9,3);
insert into applied_policy values (7,7);
"""
PARAMS = {'15.02':['1',"'00000000-0000-0000-0000-000000000001'",'2','3'],'15.09':['1','1',"'text'",'1'],'15.11':['1',"'2026-01-01'",'1'],'15.12':["'0/1'"],'15.15':['1','7','false'],'19.04':['1','1','9',"'new'",'false']}


def diagnostics(ctx):
    ctx.query(FIXTURE)
    for section in range(15,21):
        for i in range(1,16 if section==15 else 7):
            key = f'{section}.{i:02d}'
            if key=='16.05':  # run with the chat journey
                continue
            if key in ('18.01','18.02','18.04'):  # Java only, see java/
                continue
            blocks = ctx.blocks(key)
            for j,raw in enumerate(blocks):
                values = PARAMS.get(key,['1']*6)
                if key=='18.03':
                    # The two statements bind $1 independently in this fence.
                    values = ['1',"'2026-01-01'",'1']
                    raw = raw.replace('$1::bigint[]', "'{1,2}'::bigint[]")
                sql = re.sub(r'\$(\d+)', lambda m:values[int(m[1])-1], raw)
                out = ctx.query(sql)
                examples = {
                    '16.04': ['1|1|1'],
                    '18.06': ['1|71|1'],
                    '19.01': ['81|11|ship|cancel'],
                    '19.02': ['P|71|INR|60000','P|72|INR|38000'],
                    '19.03': ['A|1000|1000|9000','B|1000|1000|1000'],
                    '19.06': ['7|8|7','9|3|'],
                }
                if key in examples:
                    ctx.check(sorted(out.splitlines())==examples[key],key+' exact diagnostic results')
                if key=='18.06':
                    ctx.check(not ctx.query(sql).strip(),'18.06 a lease expiry alone cannot requeue a send')
                if key=='19.04':
                    for rev, removed in [(8,'false'),(10,'true'),(9,'false')]:
                        args = ['1','1',str(rev),"'state'",removed]
                        ctx.query(re.sub(r'\$(\d+)', lambda m:args[int(m[1])-1],raw))
                    ctx.check(ctx.query('SELECT revision,removed FROM seller_copy').strip()=='10|t',
                              '19.04 stale backfill and retry cannot resurrect a deletion')
                if key=='16.03':
                    ctx.check('H1|2|120000|f' in out, '16.03 two real movements')
                    ctx.check('H1|1|60000|f' in ctx.query("DELETE FROM bank_observation WHERE bank_ref='A';"+sql),
                              '16.03 repeated B counts once')
                if key=='16.06':
                    counts = [len(out.splitlines())]
                    for order,product in ((81,3),(82,4)):
                        counts.append(len(ctx.query(f'UPDATE restored SET product_id={product} '
                                                    f'WHERE order_id={order};'+sql).splitlines()))
                    ctx.check(counts==[4,2,0], '16.06 swapped ownership and partial repair')
                if key=='17.01' and j:
                    ctx.check(out.count('Serialization:')==2 and '3001kB' in out,
                              '17.01 TOAST projection serialization')
                if key=='20.01':
                    ctx.check('0|2' in out, '20.01 delivered vs dispatched')
                if key=='20.06':
                    ctx.check('31.25' in out,'20.06 slow transfer')
            ctx.check(bool(blocks), key+' fixture SQL executed')


def maintenance(ctx):
    init, start, concurrent, finish, sizes = ctx.blocks('21.06','postgresql')
    ctx.query(init)
    with holding(ctx,start.replace("application_name='old_reader'","application_name='holder'")):
        held = ctx.query(concurrent.replace("application_name='old_reader'","application_name='holder'"))
        ctx.check('4000|40000' in held, '21.06 old snapshot pins 40,000 dead versions')
    after = ctx.query(finish.split('COMMIT;',1)[1]+sizes)
    ctx.check('4000|0' in after, '21.06 cleanup after snapshot release')


def prepared(ctx):
    ctx.query("CREATE TABLE blocker(id int primary key); INSERT INTO blocker VALUES(1);"
              "BEGIN; UPDATE blocker SET id=2; PREPARE TRANSACTION 'teaching_fixture';")
    with ThreadPoolExecutor(1) as pool:
        waiter = pool.submit(ctx.query,"SET statement_timeout='30s'; UPDATE blocker SET id=3;")
        try:
            for _ in range(80):
                if '|0|Lock|transactionid|prepared transaction|' in ctx.query(ctx.blocks('23.02')[-1]):
                    break
                time.sleep(.05)
            else:
                raise AssertionError('23.02 lost the prepared blocker')
        finally:
            ctx.query("ROLLBACK PREPARED 'teaching_fixture';")
        waiter.result()
    ctx.check(ctx.query('SELECT id FROM blocker').strip()=='3','23.02 prepared blocker and release')


def run(ctx):
    diagnostics(ctx)
    for section,n in ((21,6),(22,7),(23,6)):
        for i in range(1,n+1):
            key = f'{section}.{i:02d}'
            blocks = ctx.blocks(key,'postgresql' if key=='23.04' else 'sql')
            if key=='21.05':
                # Exercise counters and writes without promising cold OS cache.
                blocks.extend(ctx.blocks(key,'postgresql'))
            if key=='21.06':
                maintenance(ctx)
            if key=='22.07':
                blocks.insert(1,'INSERT INTO order_header VALUES(41),(43); '
                                 'INSERT INTO order_line VALUES(41,1,1),(43,1,1),(43,2,2);')
            out = ctx.query('\n'.join(blocks))
            if key=='23.04':
                expected_rows = ['p23_m11|11|501','p23_pool|f|f','p23_m22|22|501','501',
                                 'p23_pool|f','11|501|paid','packing|1','paid|1',
                                 'p23_m11|f','p23_m22|f','p23_support|f','p23_report|f']
                ctx.check(sorted(out.splitlines()) == sorted(expected_rows),
                          '23.04 exact authorized rows, counts, and no cross-tenant update')
            ctx.check(bool(blocks), key+' SQL executed')
            if key=='23.02':
                prepared(ctx)
            for expected in {
                '21.02':['2|251|253|250|252|19|4','09:17:00|09:19:00|2'],
                '22.01':['7|side gate|{1,2}'],
                '22.05':['B|6|7|pending|cancelled'],
                '22.06':['pickup|1','ship|3'],
                '22.07':['40|0|0','41|1|1','42|0|0','43|1|2'],
                '23.03':['104|3|Verified amendment','FIX-2|101|archive-101|reviewer-7'],
                '23.04':['p23_m11|11|501','p23_m22|22|501','p23_pool|f|f'],
                '23.05':['686.80'],
                '23.06':['restricted|3|2|1','full|3|3|0','late proof|3|2|0']
            }.get(key,[]):
                ctx.check(expected in out or expected in out.replace('.00|','|'),key+' '+expected)
