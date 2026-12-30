---
name: behavioral-testing
description: Use when adding behavior, reproducing a defect, reviewing coverage, or testing a public example. Skip formatting and edits with no behavioral effect.
license: Apache-2.0
---

# Behavioral testing

Start with what the consumer can observe. Pick the cheapest public boundary
that exposes the mistake. Run documented examples as printed in a clean
environment. Record missing prerequisites instead of repairing them silently.

1. Write the outcome and a plausible wrong implementation. Pair it with a
   nearby case that must still work. Vary one meaningful input at a time.
2. Run the test before the fix. Check why it fails. An environment error
   proves nothing about behavior. For existing coverage, try the wrong
   behavior in a disposable copy and check that the right assertion fails.
3. Fix and rerun both cases, then related regressions. Use controlled events
   for timing. Bound waits so unfinished work cannot silently pass.
4. Compare each promised interface against the requirement. Two clients
   can agree on the same wrong answer. Preserve the required scope of a
   metric. A pooled result cannot prove a per-category guarantee.

For example, a classifier might always select the first category containing
a word. Pair two descriptions that share the word but imply different jobs.
Check that each result fits its intended job. Different strings alone prove
little. Use reviewed examples when relevance needs human judgment.

Report the input, expected and actual outcome, regression and remaining
uncertainty. Keep exploratory probes separate from agreed acceptance gates.
