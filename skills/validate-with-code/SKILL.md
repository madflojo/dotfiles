---
name: validate-with-code
description: Use when a focused experiment can settle a disputed assumption, such as a small reproduction, benchmark or scratch implementation. Skip settled claims, routine edits and design comparisons that need no experiment.
license: Apache-2.0
---

# Validate with code

Before committing to a design, name the claim, what would disprove it
and which decision would change. Stop if the result cannot change the work.
Return the result and its limits to the decision owner. If the evidence
reopens a material tradeoff, use `engineering-decision` when available.
Otherwise tell the owner which choice the evidence affects. Approval to run
a trial does not authorize a design change or publication.

1. Prefer an existing check. Otherwise reproduce the uncertain behavior in
   disposable space with synthetic inputs. Stay within authorized access.
   Keep credentials, production state and external writes out of the trial.
   If a fake cannot establish the real behavior, say what remains unknown.
2. Compare the current behavior and the smallest alternative on identical
   inputs. Check normal and failure behavior first. Reject a faster result
   that weakens a contract.
3. For timing, separate first use from steady state. Repeat runs in varied
   order and report variation. Count setup cost at the expected frequency.
4. Record the command, versions, evidence, limits and resulting choice.
   Preserve a useful regression as a test when in scope. Discard only your
   own disposable work. Shipping code still requires normal review.

For example, replay the same burst with and without a bounded queue.
Compare wait time, rejected work and recovery after restart. A shorter
queue achieved by silently dropping work fails the comparison.
