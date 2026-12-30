"""Print common repository landmarks without reading or executing files."""
import argparse
import json
from pathlib import Path

NAMES = {
    "AGENTS.md", "README.md", "CONTRIBUTING.md", "go.mod", "go.work",
    "package.json", "Cargo.toml", "pyproject.toml", "Makefile", "Taskfile.yml",
    "Taskfile.yaml", "Dockerfile", "compose.yaml", "main.go", "main.py",
    "pom.xml", "build.gradle", "Gemfile", "SKILL.md",
}
SKIP = {"vendor", "node_modules", "build", "dist", "target", "venv"}
LIMIT = 40


def landmarks(root):
    for entry in root.iterdir():
        if entry.is_symlink():
            continue
        if entry.name in NAMES and entry.is_file():
            yield entry.name
        elif entry.name == ".github" and entry.is_dir():
            workflows = entry / "workflows"
            if not workflows.is_symlink() and workflows.is_dir():
                yield ".github/workflows/"
        elif not entry.name.startswith(".") and entry.name not in SKIP and entry.is_dir():
            for child in entry.iterdir():
                if child.name in NAMES and not child.is_symlink() and child.is_file():
                    yield child.relative_to(root).as_posix()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path)
    args = parser.parse_args()
    try:
        paths = sorted(landmarks(args.root), key=lambda p: ("/" in p, p))
    except OSError as error:
        parser.error(str(error))
    print(json.dumps({"paths": paths[:LIMIT], "truncated": len(paths) > LIMIT}))
