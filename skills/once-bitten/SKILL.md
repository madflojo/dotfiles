---
name: once-bitten
description: Recover from an interrupted operation, verify a repair and rerun a failed check safely or distill recurring feedback into a durable improvement. Compare workflow skills only on explicit request. Skip unrelated edits and automatic memory updates.
license: Apache-2.0
---

# Once bitten, twice tested

For explicit skill trials, use [dual use](references/dual-use.md) and
skip the recovery steps unless there is an actual failure.

First protect the work. Record the expected result, observed failure,
revision and last confirmed side effect. Redact private data. Check the
real destination before repeating a write. A timeout after creating a PR
calls for a lookup by repository, branch and head. If uncertain, hold that
action and continue unrelated work. Retry an unchanged operation only
for a known transient failure within existing limits. After repairing
a deterministic cause such as a syntax error, rerun the failed check
and verify the expected state. In both cases confirm authorization
and safety before repeating any side effect.

Report recovery, cause and closure separately. A restored service or a
successful rerun shows recovery. Confirm the cause with evidence of the
failure mechanism and state what remains unknown. Claim closure only
when the applicable closure criteria and authority are satisfied.

When the question is about patterns across sessions, use
`session-analyzer` when available and inspect authorized transcripts.
Keep this skill for the current recovery and any local regression.

Separate the user's correction from your inference. Repeated attempts in
one incident count once. Seek a second independent example before suggesting
a general rule. One serious defect can earn a local regression immediately.

Prefer a type, fixture, test, lint rule or script when it can distinguish
the mistake from a nearby valid case. Show both cases. If intent matters,
keep a short rule with a counterexample. Check existing guidance before
duplicating it. Preserve useful exceptions and retire stale advice only
after verifying the replacement.

Before promoting a pattern to shared instructions, require three
occurrences across at least two tasks in 30 days and explicit approval.

For authorized notes, use ignored `.local/learnings/` in the project.
Include the symptom, cause, smallest fix, proof and limits. Keep durable
tests tracked. Propose shared changes separately when outside scope.
Read-only work stays read-only. Never install hooks, edit memory or change
schedules implicitly.
