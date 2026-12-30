---
name: engineering-decision
description: Use when choosing between materially different designs, testing a disputed assumption, or deciding whether to record an architecture decision. Skip routine fixes and implementation of settled decisions.
license: Apache-2.0
---

# Engineering decision

Name the consumer, outcome, hard constraints and decision owner. Check
existing decisions and what the available tools actually support. Compare
the current approach, smallest sufficient change and credible alternatives.
Include operating cost, reversibility and the next plausible capability.
Explain what evidence would change the choice. Separate hypothetical
demand from commitments.

## Resolve uncertainty cheaply

If measurement can change the answer, define the deciding observation
first. Prefer an existing test or a small read-only capability check.
For a scratch implementation, isolate the work, use synthetic data and
compare the same inputs, workload and failure path against a control.
Stay within authorized access. Avoid external writes, credentials and
production state. Record the command, versions, results and limitations.
Discard only disposable work you own. Production changes follow normal
implementation and review.

For example, before adding a queue to absorb bursts, replay the same burst
with the current worker and a bounded buffer. Compare wait time, rejected
work and restart behavior. If both meet the agreed constraints, explain
what extra operating work the queue would introduce.

## Leave a useful record

Use the project's decision policy. For a durable direction with material
alternatives and expensive reversal, write an architecture decision record
(ADR) in the established location. Link an existing decision when it already
settles the question. For reversible local choices use the issue or change
notes. Routine work needs no separate document.

Record status and owner, context, options, evidence and gaps, choice and
why, consequences, rollback path and a concrete reason to revisit. Link
the relevant checks. Preserve earlier decisions and link superseding ones.
Mark proposals pending until the responsible owner accepts them. Seek only
missing authority and continue unrelated authorized work.
