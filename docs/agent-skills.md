# Cloud agent environment setup

In the cloud environment's Install step, run
`bash /workspace/dotfiles/scripts/setup-agents.sh`.
Adjust the path to the reviewed dotfiles checkout.
Its revision selects both the local packages and the six shared AGENTS
files. Use a clean Linux home, Bash, standard Unix tools, Git, Node 22+,
npm with npx, and outbound HTTPS to npm and GitHub. Allow the npm registry,
GitHub API, archive and raw content endpoints. Use a trusted PATH.

**Provisional selection pending review.** Edit the single block below. Each row selects one skill from `local` or
a public GitHub repository at a full commit ID. Order matters only for
diagnosing failures. Use simple lowercase names without wildcards.

```text
local work-follow-up
local engineering-tribunal
local learn-this-project
local review-this
local fun-commit-msg
local fun-pull-requests
madflojo/go-style-agent-skill@bddbd362caaa2bc143dfb6ad39277552f014bbc2 go-style-guide
JuliusBrussee/caveman@c5fea1e0b4f1a619f1c92f0ca5faa78d746bff97 caveman
pskoett/pskoett-ai-skills@8aaf6e460ab03152a8c4c1aaebe9506acedffb28 simplify-and-harden
```

The [Skills CLI](https://github.com/vercel-labs/skills) version matches
the development dependency. Each selection runs in temporary project scope.

```sh
npx --yes skills@1.11.0 add "$source" --skill "$name" --agent codex --copy --yes
```

The CLI runs with an isolated home and cache. Both cases of HTTP_PROXY,
HTTPS_PROXY, ALL_PROXY and NO_PROXY pass through. Use HTTP(S) proxy URLs
with a host and optional port only. User information, query strings and
paths are rejected. Supply trusted, absolute CA paths via NODE_EXTRA_CA_CERTS,
SSL_CERT_FILE, SSL_CERT_DIR, GIT_SSL_CAINFO, GIT_SSL_CAPATH, CURL_CA_BUNDLE
or npm_config_cafile (also uppercase). An explicit NODE_USE_ENV_PROXY=1
is preserved for Node versions supporting it. Configure the values each client
needs. The script does not read certificate contents or forward general
npm configuration, auth tokens, client keys or TLS verification overrides.

Disabling telemetry also
disables its remote audit requests. Review sources and pins before use.
The script copies complete selected packages to `$HOME/.agents/skills`,
shared instructions to `$HOME` and the entry point to
`${CODEX_HOME:-$HOME/.codex}/AGENTS.md`. Use dedicated user directories
outside project checkouts. Keep project guidance and local additions in place.

Use exclusive access during setup. Missing packages and conflicts stop
before copying. Identical reruns are safe. A disk error or interruption
can leave partial output. Use a clean home for recovery, upgrades or
removals. No existing skill is pruned.

Run `node --test scripts/setup-agents.test.mjs` for offline stub tests.
