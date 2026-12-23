"""Transaction pooling on an isolated Docker loopback with no published ports."""
import os
import secrets
import subprocess
import time
from library import require


def run():
    tag = 'sql-proof-' + secrets.token_hex(6)
    server, proxy = tag+'-pg', tag+'-pool'
    secret = secrets.token_hex(20)
    env = dict(os.environ, POSTGRES_PASSWORD=secret, DB_PASSWORD=secret, PGPASSWORD=secret)
    created = []

    def docker(*args):
        result = subprocess.run(['docker', *args], env=env, capture_output=True,
                                text=True, timeout=180)
        if result.returncode:
            raise RuntimeError(result.stderr[-500:].replace(secret,'[redacted]'))
        return result.stdout.strip()

    def launch(name, *args):
        try:
            cid = docker('run','-d','--name',name,'--label','revision.run='+tag,*args)
            created.append(cid)
        except subprocess.TimeoutExpired:
            created.extend(docker('ps','-aq','--filter','label=revision.run='+tag,
                                  '--filter','name='+name).splitlines())
            raise

    def sql(statement, port='6432'):
        return docker('exec','-e','PGPASSWORD',server,'psql','-XqAt',
                      '-h','127.0.0.1','-p',port,'-U','postgres','-d','postgres',
                      '-v','ON_ERROR_STOP=1','-c',statement)

    def wait(port):
        for _ in range(70):
            try:
                if sql('SELECT 1',port)=='1':
                    return
            except RuntimeError:
                pass
            time.sleep(.4)
        raise RuntimeError('Disposable service did not start on port '+port)

    try:
        launch(server,'--network','none','-e','POSTGRES_PASSWORD','postgres:17.4')
        wait('5432')
        launch(proxy,'--network','container:'+server,'-e','DB_PASSWORD',
               '-e','DB_HOST=127.0.0.1','-e','DB_USER=postgres','-e','DB_NAME=postgres',
               '-e','AUTH_TYPE=scram-sha-256','-e','LISTEN_PORT=6432',
               '-e','POOL_MODE=transaction','-e','DEFAULT_POOL_SIZE=1',
               '-e','MAX_CLIENT_CONN=10','-e','QUERY_WAIT_TIMEOUT=2',
               'edoburu/pgbouncer:v1.24.1-p1')
        wait('6432')
        first = sql("BEGIN; SET LOCAL app.seller='11'; SELECT pg_backend_pid(),"
                    "current_setting('app.seller'); COMMIT;")
        pid, tenant = first.split('|')
        require(tenant=='11','Missing local setting')
        second = sql("SELECT pg_backend_pid(),coalesce(nullif(current_setting("
                     "'app.seller',true),''),'unset')")
        require(second==pid+'|unset','Expected backend reuse with cleared transaction state')

        # Keep client A connected while B takes its released backend.
        with subprocess.Popen(['docker','exec','-i','-e','PGPASSWORD',server,
                'psql','-XqAt','-h','127.0.0.1','-p','6432','-U','postgres'],
                env=env,stdin=subprocess.PIPE,stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,text=True) as holder:
            try:
                holder.stdin.write("BEGIN; SELECT pg_backend_pid();\n")
                holder.stdin.flush()
                for _ in range(35):
                    if sql("SELECT state FROM pg_stat_activity WHERE pid="+pid,'5432')=='idle in transaction':
                        break
                    time.sleep(.1)
                else:
                    raise AssertionError('A did not pin the only server')
                try:
                    sql('SELECT 2')
                except RuntimeError as exc:
                    require('query_wait_timeout' in str(exc),str(exc))
                else:
                    raise AssertionError('B bypassed the saturated server pool')
                holder.stdin.write("COMMIT;\n")
                holder.stdin.flush()
                require(sql('SELECT pg_backend_pid()')==pid,'B could not reuse A’s backend')
            finally:
                try:
                    holder.communicate(timeout=15)
                except subprocess.TimeoutExpired:
                    holder.kill()
                    holder.communicate()
                    raise
        return 'One server, transaction-local context cleared, B timed out during A and reused its backend after commit'
    finally:
        if created:
            docker('rm','-fv',*reversed(created))
