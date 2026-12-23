"""Run one Spring adapter and require its complete, fresh Surefire evidence."""

import os
import shutil
import subprocess
from xml.etree import ElementTree

from library import HERE, require


# JUnit expands the two page sizes only when the adapter actually runs.
EXPECTED = {
    "enclosingTestTransactionMasksSelfInvocation",
    "comparePaths",
    "checkedFailuresAndParticipatingRollback",
    "concurrentEditLosesAtFlushAndDetachedEditLosesAtMerge",
    "orphanRemovalFlushAndCommitGiveDifferentEvidence",
    "bulkUpdateLeavesManagedStateStale",
    "boundedAndLazyRenderTheSameCards(int)[1]",
    "boundedAndLazyRenderTheSameCards(int)[2]",
    "poolWaitIsNotADatabaseDeadlock",
    "delayedSenderCannotRecordAnOldClaim",
    "batchCountsAreNotACommit",
    "failedMigrationPreservesEarlierVersions",
}


def _generation(path):
    try:
        stat = path.stat()
    except FileNotFoundError:
        return None
    return stat.st_ino, stat.st_mtime_ns, stat.st_size


def java(ctx, containers):
    adapter = "revision.ContainerTest" if containers else "revision.LocalTest"
    project = HERE / "java"
    report = project / "target" / "surefire-reports" / f"TEST-{adapter}.xml"
    previous = _generation(report)
    env = {k: v for k, v in os.environ.items()
           if not k.startswith(("SQL_TEST_", "SPRING_"))}
    if not containers:
        env.update(SQL_TEST_URL=f"jdbc:postgresql://127.0.0.1:{ctx.port}/{ctx.db}",
                   SQL_TEST_USER=ctx.user, SQL_TEST_PASSWORD=ctx.password)
    args = [shutil.which("mvn") or "mvn", "-q", "test", f"-Dtest={adapter}",
            f"-Dsql.test.docker={str(containers).lower()}", "-DfailIfNoTests=true"]
    subprocess.run(args, cwd=project, env=env, timeout=420, check=True)

    current = _generation(report)
    require(current is not None and current != previous, f"No fresh Surefire report for {adapter}")
    suite = ElementTree.parse(report).getroot()
    require(suite.tag == "testsuite" and suite.get("name") == adapter,
            f"Wrong Surefire suite for {adapter}")
    require(suite.get("tests") == str(len(EXPECTED)) and
            all(suite.get(field) == "0" for field in ("failures", "errors", "skipped")),
            f"{adapter} must execute all {len(EXPECTED)} cases without failures or skips")
    cases = suite.findall("testcase")
    require(len(cases) == len(EXPECTED) and {c.get("name") for c in cases} == EXPECTED,
            f"Missing, duplicate or unexpected {adapter} test cases")
    require(all(c.get("classname") == adapter and
                not any(node.tag in {"skipped", "failure", "error"} for node in c)
                for c in cases), f"Unexpected class or incomplete test in {adapter}")
    return f"{adapter}: {len(cases)} tests passed, zero skipped"
