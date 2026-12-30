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

## Prepare the local workspace

From the target Git checkout, run the bundled [helper](scripts/local.py)
using Python 3.9+ and Git. Set SKILL_DIR to this skill's absolute directory.

```sh
python3 "$SKILL_DIR/scripts/local.py"
python3 "$SKILL_DIR/scripts/local.py" --apply
```

The first command previews. Use the second only for authorized setup.
It appends `/.local/` when absent and prepares three ignored directories.
Stop on conflicts or tracked notes. Never untrack someone else's files.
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
missing decisions and which checks were actually run. The helper handles
only local workspace setup. Match the remaining work to the authorized scope.
