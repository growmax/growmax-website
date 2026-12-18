"""Offline scoring for the Growmax AI Quoting Benchmark v1.0. Python 3.10+."""
import csv
import hashlib
import json
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent

def read(name):
    return json.loads((BASE / name).read_text(encoding="utf-8"))

def require(condition, error):
    if not condition:
        raise ValueError(error)

def score(filename=None):
    inputs = read("inputs.json")
    key = {r["id"]: r for r in read("answers.json")}
    require(len(key) == 21, "Wrong answer key version")
    for case in inputs["cases"]:
        actual = hashlib.sha256((BASE / case["file"]).read_bytes()).hexdigest()
        require(actual == case["sha256"], "Enquiry checksum mismatch")
    rows = {}
    if filename is None:
        for r in read("observations.json"):
            require(r["id"] not in rows, "Duplicate observation")
            rows[r["id"]] = dict(sku=r["suggestion"])
    else:
        with open(filename, newline="", encoding="utf-8-sig") as f:
            data = csv.DictReader(f)
            require(data.fieldnames == ["line","sku","sellQty","unitCents","action"], "Use the supplied CSV header")
            for row in data:
                require(None not in row and None not in row.values(), "Incomplete row or extra column")
                line = row.pop("line").strip()
                require(line in key and line not in rows, "Wrong or duplicate line ID")
                rows[line] = {k: v.strip() for k,v in row.items()}
    require(set(rows) == set(key), "Include every line, even when you hold it")
    results = {}
    for name, expected in key.items():
        actual = rows[name]
        match = actual["sku"].upper() == expected["sku"]
        results[name] = {"sku": match}
        if filename is not None:
            for field in ["sellQty","unitCents","action"]:
                ref = "" if expected[field] is None else str(expected[field])
                results[name][field] = actual[field] == ref
    def metric(ids, fields):
        failed = [i for i in ids if not all(results[i][f] for f in fields)]
        return dict(correct=len(ids)-len(failed), total=len(ids), mismatches=failed)
    output = {
        "identified":metric([i for i in key if key[i]["sku"]], ["sku"]),
        "withheld":metric([i for i in key if not key[i]["sku"]], ["sku"]),
        "catalogue_decisions":metric(key,["sku"]),
    }
    if filename is not None:
        output["complete_lines"] = metric(key,["sku","sellQty","unitCents","action"])
    return output

if __name__ == "__main__":
    try:
        require(len(sys.argv) <= 2, "Usage: python3 score.py [predictions.csv]")
        print(json.dumps(score(*sys.argv[1:]), indent=2))
    except (ValueError, KeyError, OSError, csv.Error) as exc:
        raise SystemExit("Cannot score this run. " + str(exc))
