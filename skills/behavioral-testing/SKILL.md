---
name: behavioral-testing
description: Use when adding behavior or regression tests, reproducing a defect, reviewing coverage, or testing a public example or rendered template. Skip formatting and edits with no behavioral effect.
license: Apache-2.0
---

# Behavioral testing

Start with what the consumer can observe. Pick the cheapest public boundary
that exposes the mistake. In read-only reviews, inspect the evidence and
report proposed checks, corrections and gaps. Leave the target unchanged.

Run only authorized checks in a safe environment. Use a local substitute
for examples that publish or change external state. Report substitutions,
missing prerequisites and unrun steps. If isolation is unavailable, skip
execution. For authorized implementation work:

1. Write the outcome and a plausible wrong implementation. Pair it with a
   nearby case that must still work. Vary one meaningful input at a time.
2. Run the test before the fix. Check why it fails. An environment error
   proves nothing about behavior. For existing coverage, try the wrong
   behavior in a disposable copy and check that the right assertion fails.
3. Fix and rerun both cases, then related regressions. Use controlled events
   for timing. Bound waits so unfinished work cannot silently pass.
4. Exercise the real entrypoint for wiring changes. Check that the runner
   discovered and executed the intended tests. See
   [entrypoints and examples](references/entrypoints.md).
5. Compare each promised interface against the requirement. Two clients
   can agree on the same wrong answer. Preserve the required scope of a
   metric. A pooled result cannot prove a per-category guarantee.

For agent-written tests, derive expected outcomes independently from the
contract. Challenge assumptions the implementation and tests could share,
especially when agents wrote both. Use a contrasting fixture or a disposable
faulty implementation to verify the assertion detects the mistake. Scale
independent review to the risk.

For a template change, render the actual template with synthetic examples.
Assert output for representative cases and absence of content that should
stay hidden. Inspect rendered layout when the contract is visual.

For example, a classifier might always select the first category containing
a word. Pair two descriptions that share the word but imply different jobs.
Check that each result fits its intended job. Different strings alone prove
little. Use reviewed examples when relevance needs human judgment.

Report the input, expected and actual outcome, regression and remaining
uncertainty. Keep exploratory probes separate from agreed acceptance gates.

Where valid, test falsy data and rejection reasons. Check identity when
promised. For iterative calls, make the fake reject unexpected requests.
If a test pauses work, always release it during cleanup, even on assertion
failure. Bound the whole test so a stalled operation fails explicitly.

## Progression and regression

When a project stages planned capabilities, land functional examples early.
Keep unimplemented cases visible as nonblocking progression tests. Record
the expected failure and the work that will close it. Fail real regressions
immediately. Never demote an existing failure to keep a build green.

Pair the user journey with focused unit tests at tricky boundaries.
After implementation, verify the example passes and catches the original
defect in a disposable copy. Promote it into the blocking suite with the
fix. Confirm CI actually runs it. Follow stricter repository rules.
