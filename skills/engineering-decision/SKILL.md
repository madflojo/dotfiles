---
name: engineering-decision
description: Use when weighing tradeoffs between materially different designs, including deep modules or domain boundaries, or deciding whether to record an architecture decision. Skip routine fixes, settled decisions and experiments whose only goal is to resolve a factual claim.
license: Apache-2.0
---

# Engineering decision

Name the consumer, outcome, hard constraints and decision owner. Check
existing decisions and what the available tools actually support. Compare
the current approach, smallest sufficient change and credible alternatives.
Include operating cost, reversibility and the next plausible capability.
Explain what evidence would change the choice. Separate hypothetical
demand from commitments.

## Model the domain before drawing a boundary

Trace a normal operation and a failure using the consumer's terms.
Name the identity, legal states, transitions, invariants and owner.
Check those words against callers and stored data. Record a distinction
where the same term means two things. A payment can be authorized
without being settled.

Compare the simplest direct call with a deep module, a small interface
that hides substantial policy. What must each caller know or coordinate?
Which change would require editing several callers? Prefer a boundary
that keeps one invariant together without hiding material failure modes.

For example, three callers might check stock and then decrement it.
A reserve operation can own the atomic check and expose a clear sold-out
result. Test competing reservations and repeated requests. A wrapper
that still requires callers to coordinate both steps adds little.

## Resolve uncertainty cheaply

Own the design choice and tradeoffs. If a disputed assumption could change
the choice, hand the claim to `validate-with-code` and use its evidence to
revisit the alternatives. If the result is inconclusive, state the limitation
and explain which choice it affects.

When that skill is unavailable, prefer an existing test or read-only
capability check. If an isolated trial is still warranted, stay within
authorized access and compare the same synthetic inputs against a control.
Check failure behavior and setup cost. Avoid secrets, external writes and
production state. Record commands, versions, results and limitations.
Remove only disposable work you own. Keep normal review for anything that
ships.

## Leave a useful record

Use the project's decision policy. For a durable direction with material
alternatives and expensive reversal, recommend an architecture decision
record (ADR). For analysis only, keep the recommendation in the response.
Write a file only when documentation changes are authorized. Link an
existing decision when it already settles the question.
For reversible local choices use the issue or change
notes. Routine work needs no separate document.

Record status and owner, context, options, evidence and gaps, choice and
why, consequences, rollback path and a concrete reason to revisit. Link
the relevant checks. Preserve earlier decisions and link superseding ones.
Mark proposals pending until the responsible owner accepts them. Seek only
missing authority and continue unrelated authorized work.
