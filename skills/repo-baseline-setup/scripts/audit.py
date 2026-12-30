"""Offline baseline inventory. Never invoke a project tool or expand a recipe."""
import argparse
import json
import os
from pathlib import Path
import re

FILES = (
    "README.md", "AGENTS.md", "AGENTS-review.md", "REVIEW.md", "review.md",
    ".github/REVIEW.md", ".github/review.md", ".github/dependabot.yml",
    ".github/dependabot.yaml", "Makefile", "makefile", "GNUmakefile",
    "Taskfile.yml", "Taskfile.yaml", "Taskfile.dist.yml", "Taskfile.dist.yaml",
)
TARGETS = {"test", "tests", "lint", "build", "check", "verify", "ci"}


def task_names(text):
    indent = None
    inside = False
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if not line.startswith(" "):
            inside = line.split("#")[0].strip() == "tasks:"
            indent = None
        elif inside:
            depth = len(line) - len(line.lstrip())
            if indent is None:
                indent = depth
            if depth == indent:
                yield line.partition(":")[0].strip()


def inspect(root, name):
    path = root / name
    try:
        if path.parent.is_symlink() or path.is_symlink():
            return {"state": "unchecked"}
        if path.name not in os.listdir(path.parent):
            return {"state": "missing"}
        if not path.is_file() or path.stat().st_size > 512 * 1024:
            path.stat()  # Distinguish a missing path from a non-file.
            return {"state": "unchecked"}
        text = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return {"state": "missing"}
    except (OSError, UnicodeError):
        return {"state": "unchecked"}
    if not text.strip():
        return {"state": "empty"}
    result = {"state": "present"}
    if name.startswith(".github/dependabot."):
        result["ecosystems"] = sorted(set(re.findall(
            r"""(?m)^ *(?:- *)?package-ecosystem: *["']?([a-z0-9_-]+)["']? *(?:#.*)?$""",
            text)))
    elif name.startswith("Taskfile"):
        result["targets"] = sorted(TARGETS.intersection(task_names(text)))
    elif name.lower().endswith("makefile"):
        names = re.findall(r"(?m)^([a-zA-Z0-9_. -]+):(?!=)", text)
        result["targets"] = sorted(TARGETS.intersection(" ".join(names).split()))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, help="repository root")
    args = parser.parse_args()
    args.root = args.root.resolve()
    if not args.root.is_dir():
        parser.error("supply an existing repository directory")
    print(json.dumps({key: inspect(args.root, key) for key in FILES}, indent=2))
