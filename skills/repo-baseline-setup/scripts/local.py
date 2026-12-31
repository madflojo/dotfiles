"""Prepare a repository's local workspace without touching Git's index."""
import argparse
import os
from pathlib import Path
import re
import subprocess


def git(*args):
    return os.fsdecode(subprocess.check_output(["git", *args]).removesuffix(b"\n"))


def literal_ignore_components(pattern):
    trimmed = pattern.rstrip(b" ")
    if trimmed != pattern:
        trailing_backslashes = len(trimmed) - len(trimmed.rstrip(b"\\"))
        # An odd run escapes the first trailing space.
        if trailing_backslashes % 2:
            trimmed += b" "
    return re.sub(rb"\\(.)", rb"\1", trimmed).lower().split(b"/")


def setup(apply):
    root = Path(git("rev-parse", "--show-toplevel"))
    ignore = root / ".gitignore"
    local = root / ".local"
    dirs = [local] + [local / d for d in ("learnings", "brainstorming", "scratch")]
    for path in [ignore, *dirs]:
        if path.is_symlink():
            raise SystemExit(f"refusing symlink: {path}")
        if path.exists() and not (path.is_file() if path == ignore else path.is_dir()):
            raise SystemExit(f"unexpected path type: {path}")
    # Case variants can share the same directory on supported filesystems.
    if git("-C", root, "ls-files", "--", ":(top,icase).local"):
        raise SystemExit("tracked .local content needs review")
    if git("-C", root, "ls-files", "-u", "--", ".gitignore"):
        raise SystemExit("resolve .gitignore conflict first")
    if not ignore.exists() and (
        git("-C", root, "ls-files", "--", ".gitignore")
        or git("-C", root, "diff", "--cached", "--no-renames", "--diff-filter=D",
               "--name-only", "--", ".gitignore")
    ):
        raise SystemExit("refusing to restore a deleted .gitignore")
    data = ignore.read_bytes() if ignore.exists() else b""
    lines = data.removeprefix(b"\xef\xbb\xbf").splitlines()
    if any(b".local" in literal_ignore_components(line[1:])
           for line in lines if line.startswith(b"!")):
        raise SystemExit("conflicting .local exception in .gitignore")
    append = b"/.local/" not in lines
    if append and ignore.exists() and ignore.stat().st_nlink > 1:
        raise SystemExit("refusing to append through a hard link")
    print("apply" if apply else "preview", root)
    if append:
        print("append /.local/ to .gitignore")
    for path in dirs:
        if not path.exists():
            print("create", path.relative_to(root))
    if not apply:
        return
    if append:
        eol = b"\r\n" if b"\r\n" in data else b"\n"
        prefix = eol if data and not data.endswith(b"\n") else b""
        with ignore.open("ab") as stream:
            stream.write(prefix + b"/.local/" + eol)
    for path in dirs:
        probe = str(path.relative_to(root)) + "/"
        if git("-C", root, "check-ignore", "--no-index", "--", probe) != probe:
            raise SystemExit(f"ignore verification failed for {probe}")
    for path in dirs:
        path.mkdir(mode=0o700, exist_ok=True)
    print("verified ignored local workspace")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="write the previewed changes")
    try:
        setup(parser.parse_args().apply)
    except (OSError, subprocess.CalledProcessError) as error:
        raise SystemExit(str(error))
