"""Check the paper fixture offline, or use --docker to collect real 8.19.6 observations.

Use Docker Desktop for Linux containers or a local Linux Docker daemon. No host
ports, external networks, bind mounts or existing Elasticsearch endpoints are used.
The first live run may pull the official image. A passing live run writes the JSON
record beside this script. Offline checks never produce or update runtime evidence.
"""
import argparse
from copy import deepcopy
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import time

VERSION = "8.19.6"
IMAGE = f"docker.elastic.co/elasticsearch/elasticsearch:{VERSION}"
HERE = Path(__file__).resolve().parent
LESSONS = HERE.parent / "Revision Library/Design Pattern and System Design/04 System Design Basics"
SOURCE, = LESSONS.glob("04.22 - *.md")
TEXT = SOURCE.read_text(encoding="utf-8-sig")
MAPPING, EXACT, WORDS, SWITCH = map(json.loads, re.findall(r"~~~json\n(.*?)\n~~~", TEXT, re.S))
OLD, NEW, ALIAS = "catalog-v1", "catalog-v2", "catalog-read"
BASE = {
    key: dict(tenant=tenant, sku=sku, name=name, revision=int(rev), visible=True)
    for key, tenant, sku, name, rev in re.findall(
        r"^\| ([AB]:[PQR]) \| (\w) \| (\S+) \| ([^|]+) \| (\d+) \|", TEXT, re.M)
}
AT102 = {**BASE, "A:P": dict(BASE["A:P"], name="Green Mug", revision=5),
         "A:Q": dict(tenant="A", visible=False, revision=10)}
AT103 = {**AT102, "A:R": dict(BASE["A:R"], name="Blue Mug", revision=3)}
CUTS = {100: BASE, 102: AT102, 103: AT103}
EXPECTED = {100: (["A:P"], ["A:P", "A:Q"]), 102: (["A:P"], []), 103: (["A:P"], ["A:R"])}


def check(ok, message):
    if not ok:
        raise ValueError(str(message))


def verify_hits(hits, cut, ids):
    check(hits["total"] == {"value": len(ids), "relation": "eq"}, hits)
    check(sorted(hit["_id"] for hit in hits["hits"]) == sorted(ids), hits)
    for hit in hits["hits"]:
        check(hit["_source"] == CUTS[cut][hit["_id"]], hit)


def offline():
    check(sorted(BASE) == ["A:P", "A:Q", "A:R", "B:P"], BASE)
    check(SWITCH == {"actions": [
        {"remove": {"index": OLD, "alias": ALIAS, "must_exist": True}},
        {"add": {"index": NEW, "alias": ALIAS}}]}, SWITCH)
    for cut, docs in CUTS.items():
        for query, expected in zip((EXACT, WORDS), EXPECTED[cut]):
            conditions = query["query"]["bool"]
            filters = [next(iter(item["term"].items())) for item in conditions["filter"]]
            rows = []
            for key, doc in docs.items():
                if not all(doc.get(k) == v for k, v in filters):
                    continue
                if "must" in conditions:
                    spec = conditions["must"][0]["match"]["name"]
                    check(spec["operator"] == "and", spec)
                    if not set(spec["query"].lower().split()) <= set(doc["name"].lower().split()):
                        continue
                rows.append({"_id": key, "_source": doc})
            verify_hits({"hits": rows, "total": {"value": len(rows), "relation": "eq"}}, cut, expected)
    print("Offline fixture passed at 100, 102 and 103. No runtime result implied.")


def docker(*args, timeout=40):
    return subprocess.run(["docker", *args], capture_output=True, text=True,
                          check=True, timeout=timeout).stdout.strip()


def run(container):
    audit = {"image": IMAGE, "observedUTC": datetime.now(timezone.utc).isoformat(),
             "mappings": {}, "refresh": [], "conflicts": [], "searches": [], "aliases": []}

    def request(method, path, obj=None, status=(200, 201)):
        body = ["--data-binary", json.dumps(obj)] if obj is not None else []
        output = docker("exec", container, "curl", "-sS", "--noproxy", "*",
                        "--max-time", "30", "-X", method, "-H", "Content-Type: application/json",
                        *body, "-w", "\n%{http_code}",
                        "http://127.0.0.1:9200/" + path)
        data, code = output.rsplit("\n", 1)
        check(int(code) in status, (method, path, code, data))
        return json.loads(data)

    for _ in range(60):
        try:
            info = request("GET", "")
            break
        except (subprocess.CalledProcessError, ValueError):
            if docker("inspect", "--format", "{{.State.Running}}", container) != "true":
                raise RuntimeError(docker("logs", "--tail", "15", container))
            time.sleep(2)
    else:
        raise RuntimeError(docker("logs", "--tail", "15", container))
    audit["version"] = info["version"]
    check(info["version"]["number"] == VERSION, info)
    for index in [OLD, NEW]:
        body = dict(MAPPING, settings={"number_of_replicas": 0, "refresh_interval": "-1"})
        check(request("PUT", index, body)["acknowledged"], index)
        mapping = request("GET", index + "/_mapping")[index]
        check(mapping == MAPPING, mapping)
        audit["mappings"][index] = mapping

    def write(index, key, doc, rejected_by=None):
        path = f"{index}/_doc/{key}"
        result = request("PUT", path + f"?version={doc['revision']}&version_type=external",
                         doc, (409,) if rejected_by else (200, 201))
        if rejected_by:
            stored = request("GET", path)
            check(result["error"]["type"] == "version_conflict_engine_exception", result)
            check(stored["_source"] == rejected_by and stored["_version"] == rejected_by["revision"], stored)
            audit["conflicts"].append(dict(index=index, id=key, rejected=doc["revision"],
                                           retained=stored["_version"], status=409))
        else:
            check(result["_version"] == doc["revision"], result)

    def refresh(index):
        shards = request("POST", index + "/_refresh")["_shards"]
        check(shards["failed"] == 0 and shards["successful"] == shards["total"] > 0, shards)
        audit["refresh"].append({index: shards})

    def probe(index, cut):
        found = {}
        for label, query, ids in [("exact", EXACT, EXPECTED[cut][0]),
                                  ("analyzed", WORDS, EXPECTED[cut][1]),
                                  ("all", {"query": {"match_all": {}}}, list(CUTS[cut]))]:
            result = request("POST", index + "/_search?allow_partial_search_results=false", query)
            check(not result["timed_out"] and not result["_shards"]["failed"], result)
            verify_hits(result["hits"], cut, ids)
            found[label] = {d["_id"]: d["_source"]["revision"] for d in result["hits"]["hits"]}
        audit["searches"].append(dict(index=index, cut=cut, **found))

    def alias(expected, reason):
        targets = list(request("GET", "_alias/" + ALIAS))
        check(targets == [expected], targets)
        audit["aliases"].append(dict(reason=reason, target=expected))

    def move(actions, expected, reason):
        response = request("POST", "_aliases", actions)
        check(response["acknowledged"] and not response.get("errors"), response)
        alias(expected, reason)

    for key, doc in BASE.items():
        write(OLD, key, doc)
    refresh(OLD)
    move({"actions": [{"add": {"index": OLD, "alias": ALIAS}}]}, OLD, "initial")
    probe(ALIAS, 100)
    for key in ("A:P", "A:Q"):
        write(OLD, key, AT102[key])
    write(NEW, "A:Q", AT102["A:Q"])
    for key, doc in BASE.items():
        write(NEW, key, doc, AT102[key] if key == "A:Q" else None)
    write(NEW, "A:P", AT102["A:P"])
    write(NEW, "A:P", BASE["A:P"], AT102["A:P"])
    for index in (OLD, NEW):
        refresh(index)
        probe(index, 102)
    move(SWITCH, NEW, "cutover")
    probe(ALIAS, 102)
    write(NEW, "A:R", AT103["A:R"])
    refresh(NEW)
    probe(ALIAS, 103)
    probe(OLD, 102)
    check(audit["searches"][-1]["all"] != audit["searches"][-2]["all"], "expected lag")
    alias(NEW, "rollback withheld while v1 remains at 102")
    write(OLD, "A:R", AT103["A:R"])
    for index in (OLD, NEW):
        refresh(index)
        probe(index, 103)
    reverse = deepcopy(SWITCH)
    reverse["actions"][0]["remove"]["index"] = NEW
    reverse["actions"][1]["add"]["index"] = OLD
    move(reverse, OLD, "rollback after matching 103")
    probe(ALIAS, 103)
    return audit


def live():
    endpoint = docker("context", "inspect", "--format", "{{.Endpoints.docker.Host}}")
    check(endpoint.startswith(("npipe://", "unix://")), "Local Docker socket required")
    cid = docker("run", "--detach", "--network", "none", "--hostname", "localhost", "--memory", "1536m",
                 "-e", "discovery.type=single-node", "-e", "network.host=127.0.0.1",
                 "-e", "http.host=127.0.0.1", "-e", "xpack.security.enabled=false",
                 "-e", "ingest.geoip.downloader.enabled=false", "-e", "xpack.ml.enabled=false",
                 "-e", "ES_JAVA_OPTS=-Xms512m -Xmx512m", IMAGE, timeout=600)
    check(re.fullmatch("[0-9a-f]{64}", cid), cid)
    try:
        audit = run(cid)
    finally:
        docker("rm", "-fv", cid)
    path = HERE / "check-sde-elasticsearch.json"
    path.write_text(json.dumps(audit, indent=2) + "\n", encoding="utf-8")
    print("Elasticsearch", VERSION, "passed. Runtime observations saved to", path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--docker", action="store_true", help="start one disposable local node")
    offline()
    if parser.parse_args().docker:
        try:
            live()
        except subprocess.CalledProcessError as error:
            raise SystemExit(error.stderr or str(error)) from error
