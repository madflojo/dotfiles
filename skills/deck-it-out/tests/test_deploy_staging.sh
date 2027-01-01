#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/bin" "$WORK/input/images" "$WORK/tmp"
export TMPDIR="$WORK/tmp"
export CAPTURE="$WORK/capture"

cat > "$WORK/bin/vercel" <<'STUB'
#!/usr/bin/env bash
set -euo pipefail
case "$1" in
  whoami) echo test-user ;;
  deploy)
    cp -R "$2" "$CAPTURE"
    echo 'https://slides.example.invalid'
    ;;
  *) exit 2 ;;
esac
STUB
chmod +x "$WORK/bin/vercel"
export PATH="$WORK/bin:$PATH"

case "${1:-all}" in
  all|plain)
    printf '%s\n' '<h1>Plain deck</h1>' > "$WORK/input/deck.html"
    bash "$SKILL_DIR/scripts/deploy.sh" "$WORK/input/deck.html" >/dev/null
    cmp "$WORK/input/deck.html" "$CAPTURE/index.html"
    test "$(find "$CAPTURE" -type f | wc -l | tr -d ' ')" -eq 1
    rm -rf "$CAPTURE"
    ;;
esac

if [[ "${1:-all}" == all ]]; then
    printf '%s\n' '<img src="images/logo.svg" alt="Logo">' > "$WORK/input/deck.html"
    printf '%s\n' '<svg xmlns="http://www.w3.org/2000/svg"/>' > "$WORK/input/images/logo.svg"
    printf '%s\n' 'Local draft' > "$WORK/input/notes.txt"
    mkdir -p "$TMPDIR/deck"
    printf '%s\n' 'Unrelated staging' > "$TMPDIR/deck/keep.txt"

    bash "$SKILL_DIR/scripts/deploy.sh" "$WORK/input/deck.html" images/logo.svg >/dev/null
    cmp "$WORK/input/images/logo.svg" "$CAPTURE/images/logo.svg"
    test "$(find "$CAPTURE" -type f | wc -l | tr -d ' ')" -eq 2
    grep -q 'Unrelated staging' "$TMPDIR/deck/keep.txt"
    test "$(find "$TMPDIR" -mindepth 1 -maxdepth 1 | wc -l | tr -d ' ')" -eq 1
fi
