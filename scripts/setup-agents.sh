#!/usr/bin/env bash
# Provision shared guidance and skills for a cloud agent environment.
set +x
set -euo pipefail
umask 077
root=$(cd "$(dirname "$0")/.." && pwd -P)
codex=${CODEX_HOME:-$HOME/.codex}
skills=$HOME/.agents/skills
fail() { echo "$*" >&2; exit 1; }

for dir in "$skills" "$codex"; do
    [[ $dir == /* && $dir != / && $dir != //* && /$dir/ != */../* ]] || fail "Unsafe path: $dir"
    while [[ $dir != / ]]; do
        [[ ! -L $dir && ! -e $dir/.git && ( ! -e $dir || -d $dir ) ]] || fail "Unsafe directory: $dir"
        dir=$(dirname "$dir")
    done
done
[[ -d $HOME && $HOME != / && ! -e $codex/AGENTS.override.md ]] || fail "Check home and overrides"
[[ $codex/ != "$skills/"* && $codex/ != */./* && $codex/ != *//* ]] || fail "Overlapping paths"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/home" "$tmp/project"
cd "$tmp/project"
awk '/^```text$/ {block++; active=1; next} /^```$/ {active=0}
     active {print} END {if (block != 1 || active) exit 1}' "$root/docs/agent-skills.md" > "$tmp/list"
[[ -s $tmp/list ]] || fail "Empty selection"

# Keep the installer isolated. Only pass plain network endpoints and CA paths.
network=(GIT_ALLOW_PROTOCOL=https)
if [[ ${NODE_USE_ENV_PROXY-} == 1 ]]; then network+=(NODE_USE_ENV_PROXY=1); fi
proxy='^https?://([a-zA-Z0-9._-]+|\[[0-9a-fA-F:]+\])(:[0-9]+)?/?$'
for key in HTTP_PROXY HTTPS_PROXY ALL_PROXY http_proxy https_proxy all_proxy \
           NO_PROXY no_proxy NODE_EXTRA_CA_CERTS SSL_CERT_FILE SSL_CERT_DIR \
           GIT_SSL_CAINFO GIT_SSL_CAPATH CURL_CA_BUNDLE npm_config_cafile NPM_CONFIG_CAFILE; do
    value=${!key-}
    [[ -n $value ]] || continue
    case $key in
        NO_PROXY|no_proxy)
            [[ $value != *[@?#%]* && $value != *://* && $value != *[[:cntrl:]]* ]] ||
                fail "Invalid bypass list in $key" ;;
        *_PROXY|*_proxy)
            [[ $value =~ $proxy ]] || fail "Expected a credential-free HTTP(S) proxy in $key" ;;
        *)
            [[ $value == /* && $value != *[[:cntrl:]]* ]] || fail "Expected absolute CA path in $key" ;;
    esac
    network+=("$key=$value")
done
unset value

names=()
while read -r source name extra; do
    [[ $name =~ ^[a-z0-9]+(-[a-z0-9]+)*$ && -z $extra ]] || fail "Invalid skill row"
    if [[ $source == local ]]; then
        source=$root
    else
        [[ $source =~ ^[A-Za-z0-9][A-Za-z0-9_-]*/[A-Za-z0-9_-]+@[0-9a-f]{40}$ ]] || fail "Invalid source"
    fi
    package=.agents/skills/$name
    [[ ! -e $package ]] || fail "Duplicate selection: $name"
    echo "Staging $name from $source"
    env -i PATH="$PATH" HOME="$tmp/home" CI=true DISABLE_TELEMETRY=1 \
        GIT_TERMINAL_PROMPT=0 GIT_CONFIG_NOSYSTEM=1 "${network[@]}" \
        npx --yes skills@1.11.0 add "$source" --skill "$name" --agent codex --copy --yes </dev/null
    unsafe=$(find "$package" ! -type f ! -type d -print)
    [[ -s $package/SKILL.md && -z $unsafe ]] ||
        fail "Missing or unsafe package: $name"
    names+=("$name")
done < "$tmp/list"

copy_if_new() {
    local src=$1 dst=$2
    [[ ! -L $dst ]] || fail "Symlink conflict: $dst"
    if [[ -e $dst ]]; then
        [[ ( -f $src && -f $dst ) || ( -d $src && -d $dst ) ]] || fail "Wrong type: $dst"
        local unsafe
        unsafe=$(find "$dst" ! -type f ! -type d -print)
        [[ -z $unsafe ]] || fail "Unsafe entry: $dst"
        diff -qr "$src" "$dst" >/dev/null || fail "Conflict: $dst"
    elif [[ $phase == copy ]]; then
        mkdir -p "$(dirname "$dst")"
        cp -R "$src" "$dst"
    fi
}

for phase in check copy; do
    for guide in AGENTS{,-working-style,-workflow,-validation,-review,-architecture}.md; do
        [[ -f $root/$guide && -s $root/$guide && ! -L $root/$guide ]] || fail "Missing guide: $guide"
        copy_if_new "$root/$guide" "$HOME/$guide"
    done
    copy_if_new "$root/AGENTS.md" "$codex/AGENTS.md"
    for name in "${names[@]}"; do
        copy_if_new ".agents/skills/$name" "$skills/$name"
    done
done
