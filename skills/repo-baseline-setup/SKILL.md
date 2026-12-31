---
name: repo-baseline-setup
description: Bootstrap a new repository, audit an existing baseline or prepare ignored local working space. Skip ordinary code edits and read-only discovery.
license: Apache-2.0
---

# A repo walks into a bar

Start with its first consumer. Check the root, instructions, status,
remotes, existing build targets and sibling conventions. Respect existing
choices. For an audit, return the gaps without editing. Only initialize Git
if creating a repository is in scope. Never infer remote or release authority.

## Audit without running project code

Run the bundled [inventory](scripts/audit.go) with Go 1.26+ and an
explicit repository root. Set SKILL_DIR to this skill's absolute directory.

```sh
GO111MODULE=off GOWORK=off GOTOOLCHAIN=local GOPROXY=off \
  go run "$SKILL_DIR/scripts/audit.go" "$PWD"
```

Check the JSON for agent and review guidance, README, Dependabot and
Make or Task entry points. Treat alternate paths as alternatives. Missing
files are observations. Check which conventions actually apply. Empty
files need inspection. Links, non-files, unreadable files and files over
512 KiB are unchecked. Use a stable checkout.

Target and ecosystem names are textual hints. Inspect includes, dynamic
targets, schedules, manifests and CI separately before claiming coverage.
The inventory neither validates YAML nor runs recipes. Stop after reporting
an audit unless setup was requested.

## Preserve agreed quality limits

Look for existing checks, owners and the CI job that enforces each limit.
Trace one known breach and one valid control through the same command.
During an audit, inspect existing evidence only. Mark unverified enforcement
explicitly. Never infer enforcement from a filename.

When setup is authorized, reuse the repository's runner. For a measured
limit, pin the workload, units, direction and accepted value independently
of the report. Require missing data to produce an error. Use the
`non-functional-requirements` helper if available and suitable. Keep a
failing example and a passing control. A new limit or a weaker threshold
needs the responsible owner's agreement.

## Prepare the local workspace

From the target Git checkout, run the bundled [helper](scripts/local.go)
using Go 1.26+ and Git on macOS or Linux. Set SKILL_DIR to this skill's
absolute directory.

```sh
GO111MODULE=off GOWORK=off GOTOOLCHAIN=local GOPROXY=off \
  go run "$SKILL_DIR/scripts/local.go"
GO111MODULE=off GOWORK=off GOTOOLCHAIN=local GOPROXY=off \
  go run "$SKILL_DIR/scripts/local.go" --apply
```

The first command previews. Use the second only for authorized setup.
It appends `/.local/` when absent and prepares three ignored directories.
Stop on tracked notes under any capitalization of `.local` or on an
explicit `.local` exception. Before applying, review any wildcard
exceptions that should keep local files visible. Never untrack someone
else's files.
Inspect the resulting status and ignore rule. Keep secrets out of notes.

- `.local/learnings/` holds observed surprises, evidence and exceptions.
- `.local/brainstorming/` holds alternatives and unresolved questions.
- `.local/scratch/` holds disposable probes and generated output.

Git does not recreate empty folders on clone. Rerun setup per checkout.
Keep durable decisions, build inputs and regression tests in tracked files.

For workspace-only requests, stop here. Continue only for authorized
baseline work, within the requested scope.

## Establish a working baseline

1. Document purpose, prerequisites, a copyable first success and expected
   output. For a public project, check contribution guidance and license
   intent. Leave unknown legal terms undecided.
2. Use the native toolchain. Expose stable build, lint and test commands.
   Prefer existing Make targets. Add a small Makefile when it simplifies
   repeat use. Prove one real user journey and one failure first.
3. For GitHub projects, run those same checks on PRs with read-only access.
   Follow repository pinning conventions. Keep publishing and secrets out
   of PR jobs. Configure Dependabot for detected manifests and Actions.
   Test the workflow locally when practical. Identify unrun hosted checks.
4. Match commitlint, Release Please, changelogs and delivery to the actual
   release model. Skip a release pipeline for a notes repo. Never publish,
   change protections or provision credentials as a side effect of setup.

Verify from a clean checkout when possible. Report working commands,
missing decisions and which checks were actually run. The workspace helper handles
only local workspace setup. Match the remaining work to the authorized scope.
