"""Live local replay and promotion checks for 02.11 and 03.07.

Use a dedicated pair. Neither stopping the runner's own server nor promoting
a standby while the primary is still operating would be a valid test.
"""

from contextlib import contextmanager
import os
from pathlib import Path
import re
import shutil
import socket
import subprocess
import tempfile
import time


def _two_ports():
    with socket.socket() as primary, socket.socket() as standby:
        primary.bind(("127.0.0.1", 0))
        standby.bind(("127.0.0.1", 0))
        return primary.getsockname()[1], standby.getsockname()[1]


def _ctl(ctx, directory, action, *args):
    executable = ctx.bin / ("pg_ctl.exe" if os.name == "nt" else "pg_ctl")
    cmd = [str(executable), action, "-D", str(directory), "-w", "-t", "45", *args]
    # Windows can inherit a controller pipe into the postmaster, so keep
    # both streams off pipes. The server has its own temporary log.
    env = {k: v for k, v in os.environ.items() if not k.startswith("PG")}
    subprocess.run(cmd, check=True, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                   stderr=subprocess.DEVNULL, timeout=55, env=env)


@contextmanager
def _server(ctx, data, port):
    opts = (f"-h 127.0.0.1 -p {port} -c wal_level=replica -c hot_standby=on "
            "-c max_wal_senders=4 -c wal_keep_size=64MB")
    if os.name != "nt":
        opts += " -c unix_socket_directories=''"
    try:
        _ctl(ctx, data, "start", "-l", str(data.with_suffix(".log")), "-o", opts)
        yield
    finally:
        if (data / "postmaster.pid").exists():
            _ctl(ctx, data, "stop", "-m", "fast")


def _read(ctx, port, sql):
    return ctx.pg("psql", ["-X", "-qAtw", "-v", "ON_ERROR_STOP=1", "-h", "127.0.0.1",
                           "-p", str(port), "-U", ctx.user, "-d", "postgres", "-c", sql]).strip()


def _wait_for(ctx, port, predicate, label):
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        if _read(ctx, port, "SELECT " + predicate) == "t":
            return
        time.sleep(0.1)
    raise AssertionError(f"Timeout waiting for {label}")


def _replay(ctx, writer, reader):
    _wait_for(ctx, writer, "EXISTS (SELECT FROM pg_stat_replication WHERE state='streaming')",
              "active streaming connection")
    ctx.check(_read(ctx, reader, "SELECT pg_is_in_recovery()") == "t",
              "02.11 streaming server is a standby")
    _read(ctx, reader, "SELECT pg_wal_replay_pause()")
    # Recovery can be idle. Generate a real WAL record so it sees the request.
    _read(ctx, writer, "SELECT pg_create_restore_point('pause_probe')")
    _wait_for(ctx, reader, "pg_get_wal_replay_pause_state()='paused'", "paused replay")
    _read(ctx, writer, "INSERT INTO replay_order VALUES (106)")
    marker = _read(ctx, writer, "SELECT pg_current_wal_insert_lsn()")
    if not re.fullmatch(r"[0-9A-F]+/[0-9A-F]+", marker):
        raise AssertionError("Invalid post-commit WAL marker")
    bound = f"'{marker}'::pg_lsn"
    _wait_for(ctx, reader, f"pg_last_wal_receive_lsn()>={bound}", "receipt of commit WAL")
    read_order = "SELECT count(*) FROM replay_order WHERE id=106"
    ctx.check(_read(ctx, writer, read_order) == "1" and _read(ctx, reader, read_order) == "0"
              and _read(ctx, reader, f"SELECT pg_last_wal_replay_lsn()<{bound}") == "t",
              "02.11 received WAL does not make an unplayed commit visible")
    diagnostic = ctx.blocks("02.11", "postgresql")[0]
    ctx.check(_read(ctx, reader, diagnostic).startswith("t|"),
              "02.11 standby diagnostics execute on a physical standby")
    _read(ctx, reader, "SELECT pg_wal_replay_resume()")
    _wait_for(ctx, reader, f"pg_last_wal_replay_lsn()>={bound}", "replay through commit")
    ctx.check(_read(ctx, reader, read_order) == "1",
              "02.11 fresh standby read sees 106 after replay")


def _verify_backup(ctx, replica):
    """Only damage a throwaway copy. The original will actually be started."""
    ctx.pg("pg_verifybackup", [replica])
    ctx.check(True, "03.08 base backup passes WAL and manifest verification")
    damaged = replica.parent / "damaged"
    shutil.copytree(replica, damaged)
    version = damaged / "PG_VERSION"
    original = version.read_bytes()
    for label, replacement in (("missing", None), ("same-size corruption", b"X" * len(original))):
        if replacement is None:
            version.unlink()
        else:
            version.write_bytes(replacement)
        try:
            ctx.pg("pg_verifybackup", [damaged])
        except RuntimeError as exc:
            ctx.check("PG_VERSION" in str(exc), "03.08 detected " + label + " in PG_VERSION")
        else:
            raise AssertionError("pg_verifybackup accepted " + label)


def run(ctx):
    writer, reader = _two_ports()
    with tempfile.TemporaryDirectory(prefix="stream-", dir=ctx.tmp) as root:
        work = Path(root)
        primary, replica = work / "writer", work / "reader"
        credential = work / "initpw"
        credential.write_text(ctx.password + "\n", encoding="utf-8")
        credential.chmod(0o600)
        ctx.pg("initdb", ["-U", ctx.user, "--auth=scram-sha-256",
                          "--pwfile", str(credential), "--no-locale", "-E", "UTF8",
                          "-D", str(primary), "--no-sync"])
        credential.unlink()
        # Configure recovery explicitly instead of using -R. Keep the
        # temporary password solely in an owner-readable passfile.
        passfile = work / "replication.pgpass"
        secret = ctx.password.replace("\\", "\\\\").replace(":", "\\:")
        passfile.write_text(f"127.0.0.1:{writer}:replication:*:{secret}\n", encoding="utf-8")
        passfile.chmod(0o600)
        with _server(ctx, primary, writer):
            _read(ctx, writer, "CREATE TABLE replay_order(id integer PRIMARY KEY)")
            ctx.pg("pg_basebackup", ["-D", str(replica), "-X", "stream", "-c", "fast",
                                     "--no-sync", "-w", "-U", ctx.user,
                                     "-h", "127.0.0.1", "-p", str(writer)])
            _verify_backup(ctx, replica)
            (replica / "standby.signal").touch()
            # Quote libpq string content, then quote the config-file value.
            path = passfile.resolve().as_posix().replace("'", "\\'")
            if not re.fullmatch(r"[A-Za-z_][A-Za-z_0-9]*", ctx.user):
                raise ValueError("The disposable replication user must be a simple name")
            conn = (f"host=127.0.0.1 port={writer} user={ctx.user} "
                    f"passfile='{path}' application_name=revision_reader")
            setting = conn.replace("\\", "\\\\").replace("'", "''")
            with (replica / "postgresql.auto.conf").open("a", encoding="utf-8") as config:
                config.write(f"\nprimary_conninfo = '{setting}'\n")
            with _server(ctx, replica, reader):
                _replay(ctx, writer, reader)
                _ctl(ctx, primary, "stop", "-m", "fast")
                ctx.check(not (primary / "postmaster.pid").exists(),
                          "03.07 old writer stopped before promotion")
                _ctl(ctx, replica, "promote")
                _wait_for(ctx, reader, "NOT pg_is_in_recovery()", "standby promotion")
                _read(ctx, reader, "INSERT INTO replay_order VALUES(107)")
                ids = _read(ctx, reader, "SELECT array_agg(id ORDER BY id) FROM replay_order")
                ctx.check(ids == "{106,107}", "03.07 reconnect after promotion retains order and canary")
