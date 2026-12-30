---
name: non-functional-requirements
description: Use when designing systems or changing latency, capacity, reliability, observability, maintainability, security or recovery. Skip cosmetic edits.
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
