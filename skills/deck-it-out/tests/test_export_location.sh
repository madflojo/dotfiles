#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/bin"
export REAL_NODE
REAL_NODE=$(command -v node)

for command in npm npx open xdg-open; do
    printf '%s\n' '#!/usr/bin/env bash' 'exit 0' > "$WORK/bin/$command"
    chmod +x "$WORK/bin/$command"
done
cat > "$WORK/bin/node" <<'STUB'
#!/usr/bin/env bash
set -euo pipefail
"$REAL_NODE" --check "$1"
printf 'Synthetic PDF output\n' > "$4"
STUB
chmod +x "$WORK/bin/node"
export PATH="$WORK/bin:$PATH"

cd "$WORK"
printf '<section class="slide">Example</section>\n' > deck.html
bash "$SKILL_DIR/scripts/export-pdf.sh" deck.html 'reports/deck.pdf' >/dev/null
grep -q 'Synthetic PDF output' reports/deck.pdf
bash "$SKILL_DIR/scripts/export-pdf.sh" deck.html >/dev/null
grep -q 'Synthetic PDF output' deck.pdf
