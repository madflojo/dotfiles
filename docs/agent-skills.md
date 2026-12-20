# Cloud agent environment setup

In the cloud environment's Install step, run
`bash /workspace/dotfiles/scripts/setup-agents.sh`.
Use a fresh, trusted dotfiles checkout and adjust the path as needed.
The checkout supplies the local packages and the six shared AGENTS files.
The script never updates your checkout.

Use a clean Linux home, Bash, standard Unix tools, Git, Node 22+,
npm with npx, and outbound HTTPS to npm and GitHub. Allow the npm registry,
GitHub API, archive and raw content endpoints. Use a trusted PATH.

## Provisional selection

Edit the block below to select skills. Each row contains either `local`
or a public GitHub `owner/repo`, followed by a lowercase skill name.
Use plain repository names without tags, branches or commit IDs.
The Skills CLI resolves remote sources from their default branches at setup.

General development covers concise communication, repository discovery,
independent review, commits, pull requests, hardening, Go and test-driven
development. Ongoing maintenance adds two active skills. `work-follow-up`
tracks assigned work through validation and handoff. `review-this` provides
a structured review of an individual change.

```text
local work-follow-up
local engineering-tribunal
local learn-this-project
local review-this
local fun-commit-msg
local fun-pull-requests
madflojo/go-style-agent-skill go-style-guide
JuliusBrussee/caveman caveman
pskoett/pskoett-ai-skills simplify-and-harden
obra/superpowers test-driven-development
```

## Installation behavior

Each selection runs in a temporary project using the documented
[Skills CLI](https://github.com/vercel-labs/skills) command. The CLI and
remote skills can change between builds. Rebuild the environment from
a clean home and fresh checkout to pick up updates.

```sh
npx --yes skills add "$source" --skill "$name" --agent codex --copy --yes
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

Disabling telemetry also disables remote audit requests.
Review the selected sources before running setup.
The script copies complete selected packages to `$HOME/.agents/skills`,
shared instructions to `$HOME` and the entry point to
`${CODEX_HOME:-$HOME/.codex}/AGENTS.md`. Use dedicated user directories
outside project checkouts. Keep project guidance and local additions in place.

Use exclusive access during setup. Missing packages and conflicts stop
before copying. Identical reruns are safe. A disk error or interruption
can leave partial output. Use a clean home for recovery, upgrades or
removals. No existing skill is pruned.

Run `node --test scripts/setup-agents.test.mjs` for offline stub tests.
