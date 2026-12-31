---
name: non-functional-requirements
description: Use when setting operating limits, checking measured thresholds, designing systems or changing latency, capacity, reliability, observability, maintainability, security or recovery. Skip cosmetic edits.
license: Apache-2.0
---

# Non-functional requirements

Identify the consumer and failure they would notice. Inspect existing
commitments before asking about unknowns that could change the design.
Separate observed baselines, proposed targets and agreed limits. Never
invent a service objective to make a decision appear measurable.

For system designs consider every category and explain exclusions. For
bounded changes follow affected requirements through implementation.

- **Performance.** Compare normal, peak and degraded workloads, including
  tail latency, queues, capacity and resource cost.
- **Reliability.** Check availability for new requests separately from
  resiliency for work already accepted. Interrupt, recover and reconcile.
- **Observability.** Start from an operator question. Name a signal,
  detection delay, action and owner. Check what becomes invisible during
  the failure. Avoid sensitive data and unbounded labels.
- **Maintainability.** Identify support work, rollout, rollback and who
  will keep the check useful as the system evolves.
- **Security.** Trace the actor, boundary and data. Check least privilege
  and denied behavior even on fallback paths.

Example: rapid worker replacement can preserve HTTP availability while
losing accepted jobs. Compare accepted and completed work after interruption.
Check that an operator can find and resume only missing work without
repeating successful side effects.

Capture the condition, measurable outcome, evidence, gap and ongoing owner.
Distinguish planned checks from observed results. Preserve any required
independent SRE and security reviews.

- “Make checkout fast” leaves the workload and limit unknown. An agreed
  target could be checkout p99 at most 400 ms for 15 minutes at 200
  requests per second.
- “The worker restarted” checks process recovery. To check the work,
  interrupt after acceptance and verify each job finishes once within the
  agreed recovery window.
- “The dashboard is green” leaves detection untested. Inject a known
  failure, measure time until the owning team sees it, and check that the
  alert points to the next diagnostic action.

## Check agreed numeric limits

Prefer an existing project check. Otherwise use the bundled
[limit checker](scripts/check-limits.go) with Go 1.26 or later.
Set SKILL_DIR to the absolute directory containing this SKILL.md.
Set CHECK_LIMITS to an absolute binary path in a temporary directory.
Keep approved limits separate from observed values. Use exactly the same
keys in both JSON files. Encode workload, metric and units in each key.

For example, an owner might approve this limits.json file:

```json
{"peak_p99_ms":{"max":100},"recovery_jobs":{"min":12}}
```

A matching report.json contains measurements:

```json
{"peak_p99_ms":95,"recovery_jobs":12}
```

```sh
GO111MODULE=off GOWORK=off GOTOOLCHAIN=local GOPROXY=off \
  go build -o "$CHECK_LIMITS" "$SKILL_DIR/scripts/check-limits.go" &&
  "$CHECK_LIMITS" limits.json report.json
```

The command reads two local files. Each limit has one inclusive minimum
or maximum. Exit 0 means all values met their bounds. Exit 1 lists breaches
on standard error. Exit 2 indicates invalid input, including missing,
extra or duplicate keys. The checker compares the supplied decimal values
exactly. Each magnitude must be finite and no larger than the largest finite
IEEE 754 binary64 value. Rounding before export can hide a breach. Record the
conditions and revision with the evidence. The checker cannot verify
measurement quality, detect mislabeled units or judge the objective.
