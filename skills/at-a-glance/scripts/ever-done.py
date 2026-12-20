#!/usr/bin/env python3
"""Find canonical task IDs marked done in committed registry snapshots."""

import argparse
import json
from pathlib import PurePosixPath
import re
import subprocess
import sys


TASK_PATH = re.compile(rb"([0-9]{4}[b-z]?)-[^/]+/task\.md")
TASK_ID = re.compile(rb"(?m)^x-taskid:[ \t]*(['\"]?)([0-9]{4}[b-z]?)\1[ \t]*(?:#[^\n]*)?$")
DONE = re.compile(rb"(?m)^x-taskstate:[ \t]*(['\"]?)done\1[ \t]*(?:#[^\n]*)?$")
REGULAR = {b"100644", b"100755"}


def git(root, *args, data=None):
    return subprocess.run(["git", "-C", root, *args], input=data, stdout=subprocess.PIPE, check=True).stdout


def task_roots(projects):
    roots = {}
    for arg in projects:
        project, sep, docs = arg.partition("=")
        path = PurePosixPath(docs)
        if not (sep and re.fullmatch(r"[a-z0-9][a-z0-9-]*", project) and docs):
            raise ValueError(f"expected project-key=docs-path: {arg!r}")
        if path.is_absolute() or ".." in path.parts or project in roots:
            raise ValueError(f"invalid or repeated project root: {arg!r}")
        roots[project] = str(path / "tasks").encode("utf-8") + b"/"
    if len(set(roots.values())) != len(roots):
        raise ValueError("a task root is assigned to multiple projects")
    return roots


def completed(root, revision, roots):
    if git(root, "rev-parse", "--is-shallow-repository").strip() != b"false":
        raise ValueError("complete registry history is required")
    if not re.fullmatch(r"[0-9a-f]{40}|[0-9a-f]{64}", revision):
        raise ValueError("pass a pinned full commit ID")
    if git(root, "rev-parse", "--verify", f"{revision}^{{commit}}").strip().decode() != revision:
        raise ValueError("the pinned ID is not a commit")

    raw = git(root, "--literal-pathspecs", "log", "--first-parent", "--diff-merges=first-parent",
              "--root", "--format=", "--raw", "--no-renames", "--no-abbrev", "-z", revision,
              "--", *(path.decode().removesuffix("/") for path in roots.values()))
    words = raw.rstrip(b"\0").split(b"\0") if raw else []
    if len(words) % 2:
        raise ValueError("unexpected raw Git history")
    blobs = {}
    for header, path in zip(words[::2], words[1::2]):
        _, mode, _, oid, _ = header.strip().split()
        if mode not in REGULAR:
            continue
        for project, prefix in roots.items():
            if path.startswith(prefix) and (match := TASK_PATH.fullmatch(path[len(prefix):])):
                blobs.setdefault(oid, set()).add((project, match[1]))
    if not blobs:
        return []

    batch = git(root, "cat-file", "--batch", data=b"\n".join(blobs) + b"\n")
    seen = set()
    position = 0
    for oid in blobs:
        end = batch.index(b"\n", position)
        if not (match := re.fullmatch(rb"([0-9a-f]+) blob ([0-9]+)", batch[position:end])) or match[1] != oid:
            raise ValueError("unexpected Git blob response")
        position = end + 1 + int(match[2])
        lines = batch[end + 1:position].splitlines()
        position += 1
        if not lines or lines[0] != b"---" or b"---" not in lines[1:]:
            continue
        fm = b"\n".join(lines[1:lines.index(b"---", 1)])
        if (task_id := TASK_ID.search(fm)) and DONE.search(fm):
            seen.update(f"{project}/{task_id[2].decode()}" for project, path_id in blobs[oid] if path_id == task_id[2])
    if position != len(batch):
        raise ValueError("unexpected trailing Git blob response")
    return sorted(seen)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root")
    parser.add_argument("revision")
    parser.add_argument("projects", nargs="+", metavar="PROJECT=DOCS")
    args = parser.parse_args()
    try:
        print(json.dumps(completed(args.root, args.revision, task_roots(args.projects))))
    except (ValueError, subprocess.CalledProcessError) as exc:
        print(f"ever-done: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
