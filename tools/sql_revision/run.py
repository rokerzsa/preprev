"""Run from any directory with Python 3.10+. No existing database is used."""
import argparse
from contextlib import contextmanager
import importlib
import json
import os
from pathlib import Path
import secrets
import shutil
from maven import java
import socket
import subprocess
import sys
import tempfile
import time
import traceback

from library import HERE, Library, require

LOCAL = ('shop','finance','chat','cases','companions','standby')
ALL = ('library', *LOCAL, 'java','containers','pool')


def pg_bin():
    binary = shutil.which('pg_ctl')
    default = Path(binary).parent if binary else Path('C:/Program Files/PostgreSQL/17/bin')
    return Path(os.environ.get('PG_BIN', default)).resolve()


class Context:
    def __init__(self, folder, library):
        self.tmp = Path(folder)
        self.data = self.tmp/'data'
        self.bin = pg_bin()
        self.library = library
        self.blocks = library.blocks
        self.user = 'library_test'
        self.password = secrets.token_hex(24)
        self.db = 'postgres'
        self.checks = []
        with socket.socket() as sock:
            sock.bind(('127.0.0.1',0))
            self.port = sock.getsockname()[1]

    def check(self, condition, label):
        require(condition, label)
        self.checks.append(label)

    def env(self):
        # Never inherit a service file, database endpoint or client startup flags.
        base = {k:v for k,v in os.environ.items() if not k.startswith('PG')}
        return dict(base, PGUSER=self.user, PGPASSWORD=self.password, PGDATABASE=self.db,
                    PGHOST='127.0.0.1', PGPORT=str(self.port), PGCLIENTENCODING='UTF8',
                    PGCONNECT_TIMEOUT='5', PGOPTIONS='-c statement_timeout=90000')

    def pg(self, tool, args, sql=None):
        exe = self.bin/(tool+('.exe' if os.name=='nt' else ''))
        proc = subprocess.run([str(exe),*map(str,args)],cwd=self.tmp,env=self.env(),
            input=sql,encoding='utf8',errors='replace',timeout=150,
            stderr=subprocess.STDOUT if tool=='pg_ctl' else subprocess.PIPE,
            stdout=subprocess.DEVNULL if tool=='pg_ctl' else subprocess.PIPE)
        if proc.returncode:
            raise RuntimeError(f"{tool} exited {proc.returncode}: {(proc.stderr or '')[-1800:]}")
        return proc.stdout or ''

    def query(self, sql, db=None):
        return self.pg('psql',['-X','-qAt','-v','ON_ERROR_STOP=1','-d',db or self.db],sql)


@contextmanager
def cluster(library):
    with tempfile.TemporaryDirectory(prefix='sql_revision_') as folder:
        ctx = Context(folder,library)
        pw = ctx.tmp/'credential'
        pw.write_text(ctx.password,encoding='ascii')
        ctx.pg('initdb',['-D',ctx.data,'-U',ctx.user,'--auth=scram-sha-256',
                         '--pwfile='+str(pw),'-E','UTF8','--locale=C'])
        pw.unlink()
        with (ctx.data/'postgresql.conf').open('a',encoding='ascii') as conf:
            conf.write("\nlisten_addresses='127.0.0.1'\nwal_level=replica\n"
                       "max_prepared_transactions=5\nport="+str(ctx.port)+"\n")
            if os.name!='nt':
                conf.write("unix_socket_directories=''\n")
        try:
            ctx.pg('pg_ctl',['-D',ctx.data,'-l',ctx.tmp/'primary.log','-w','start'])
            info = ctx.query('SHOW server_version;').strip()
            require(info.startswith('17.'), 'Use PostgreSQL 17 via PG_BIN')
            print('Temporary PostgreSQL',info,flush=True)
            yield ctx
        finally:
            if (ctx.data/'postmaster.pid').exists():
                ctx.pg('pg_ctl',['-D',ctx.data,'-m','fast','-w','stop'])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--only', nargs='+', choices=ALL, help='Limit suites explicitly')
    parser.add_argument('--report',type=Path,default=HERE/'report.json')
    opts = parser.parse_args()
    suites = list(dict.fromkeys(opts.only or ALL))
    report = {name:{'status':'not run'} for name in ALL}
    lib = Library()

    def test(name, action, ctx=None):
        start = time.monotonic()
        before = len(ctx.checks) if ctx else 0
        print('RUN', name,flush=True)
        try:
            result = action()
            report[name] = {'status':'passed','detail':result or ''}
        except Exception as exc:
            report[name] = {'status':'failed','detail':str(exc)}
            traceback.print_exc()
        if ctx:
            report[name]['checks'] = ctx.checks[before:]
        report[name]['seconds'] = round(time.monotonic()-start,2)
        print(name,report[name]['status'],len(report[name].get('checks',[])),
              report[name]['detail'],flush=True)

    test('library',lib.validate)
    local = [s for s in suites if s in LOCAL or s=='java']
    if local:
        try:
            with cluster(lib) as ctx:
                for name in local:
                    def execute():
                        ctx.db = 'postgres'
                        db = 'test_'+name
                        ctx.query(f'CREATE DATABASE {db};')
                        ctx.db = db
                        if name=='java':
                            return java(ctx,False)
                        return importlib.import_module(name).run(ctx)
                    test(name,execute,ctx)
        except Exception as exc:
            report['cluster'] = {'status':'failed','detail':str(exc)}
            traceback.print_exc()
    if 'containers' in suites:
        test('containers',lambda:java(None,True))
    if 'pool' in suites:
        test('pool',lambda:importlib.import_module('pool').run())
    output = {'suites':report,'sql_inventory':lib.inventory()}
    opts.report.write_text(json.dumps(output,indent=2,ensure_ascii=False,default=str),encoding='utf8')
    print('Report',opts.report)
    return int(any(report[name]['status']!='passed' for name in suites+['library']) or 'cluster' in report)


if __name__=='__main__':
    sys.exit(main())
