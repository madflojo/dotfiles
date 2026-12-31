# Decisions and feature verification

Use existing issues, specifications or test files. A small change can fit
in one note. Create shared records only within the requested scope.

## What must the next session decide?

For work that spans sessions, state the destination and the questions
blocking it. Give each question a stable reference, owner, dependencies,
options, evidence and next action. Separate open questions from accepted
decisions. Continue independent work while blocked. On resume, recheck
the referenced revision and invalidate only conclusions affected by drift.

For example, D1 asks whether an export must survive process restart.
The product owner must confirm the promise. The answer affects persistence
and recovery tests. Pagination fixtures can proceed either way. Once D1
is settled, link the accepted answer and the check below. Use an ADR for
a consequential choice with material alternatives and costly reversal.
Keep task progress separate from decision history.

## How can another engineer prove the feature works?

Record each important journey next to its contract. Include the entry
point, safe fixture, exact invocation, expected user-visible result,
durable effects, failure control, misleading success signal and cleanup.
Use existing tests or add a runnable check when authorized. Identify
the last verified revision, owner and known coverage limits.

Suppose D1 requires recovery. An example project exposes this test:

```sh
go test -count=1 -run '^TestExportResume$' -v ./internal/export
```

This command is illustrative. Substitute the actual repository command.
The test starts a local export with 101 unique records, stops the worker
after the first durable page, restarts it against the same temporary store
and compares the downloaded IDs with the complete expected sequence.
It cleans up its own store. The test must fail if the last page disappears
or the first page repeats. An accepted job, a success exit with no matching
tests or an existing output file cannot establish recovery.

When an entry point, dependency or contract changes, rerun the affected
journey and its failure control in isolation. Verify the named test ran.
Update stale steps or mark them unverified. Keep real publishing, production
writes and credentials out of examples. Report any gap a substitute leaves.
