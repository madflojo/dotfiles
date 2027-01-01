---
name: dont-overcomplicate-things
description: >-
  Use for engineering brainstorming, discovery, user stories, implementation
  plans and every architecture or design decision. Apply to every code or
  test change that involves engineering judgment, including small fixes,
  refactoring and new features. Use when choosing tools, dependencies or
  operational practices, investigating a proposed fix or asking “Do we need
  this?” Also use when assessing an engineering proposal, workflow or
  policy. Skip factual lookups, translation and purely mechanical edits with
  no engineering choice. This skill does not conduct independent reviews.
license: Apache-2.0
---

# Don’t Overcomplicate Things

Start with the simplest complete solution a maintainer can understand.
Make useful knowledge cheap to reach. Give the common path first and keep
hard cases, exceptions and evidence in the references. Judge the correctness
and completeness of the work before optimizing whole-task cost.

## Where to start

Apply the six principles from the first idea through verification. Read the
references that match the decision as it comes up.

- Comparing materially different options? Use the [decision questions](references/scorecard.md).
- Deciding what to build, reuse or operate? See [worked examples](references/examples.md).
- Changing code or tests? Use [Write it right](references/write-it-right.md).
- Deciding where work belongs or what a simplification must preserve?
  Compare the [code examples](references/code-examples.md).

For proposal or workflow review, trace an ordinary request through each
handoff. Check whether the next step can act using the evidence and
permissions it receives. Change one fact that matters and look for lost
protections or stranded work. Use the required independent review process.

## Six principles

Follow the rules. Use the guidelines by default and explain material exceptions.

### 1. Understand the problem

**Rule.** Establish the purpose, workload, lifespan and expected evolution.
Identify the human or software consumer and their outcome. Developer
convenience counts only when the developer is a consumer.

**Guideline.** Trace the reported problem before accepting the proposed
fix. Show who a failure affects and how. Refine missing requirements that
change the choice. Look for a way to meet competing needs together. Keep
access limits intact. Surface unclear permissions or unresolved priorities.
Check each affected consumer and interface. State what each will observe
and how to verify it, including when existing behavior should suffice.

### 2. Choose the right size

**Rule.** Consider existing configuration, functions, workflows, libraries,
modules and the current deployment. Justify a separate service with a
requirement such as isolation or independent scaling.

**Guideline.** Check project capabilities and conventions. Prefer familiar
tools when they fit. Justify new dependencies and upkeep. Build for intended
changes. A prototype only needs to answer its question. Form your own
proposal before asking permission for broader research.

### 3. Put decisions where they belong

**Guideline.** Look one call earlier. A different order or a better return
value may eliminate work. Reuse code when responsibilities fit. Keep
independent policies easy to separate. Put complexity where the information,
authority and ability to maintain it live. Retry only when safe and within
the caller’s budget. Check who inherits work that moves.

### 4. Make change safe

**Rule.** Keep changes understandable and testable. Testability alone can
justify an abstraction with one implementation. Preserve correctness,
contracts, validation, accessibility, security and recovery. Check callers
and strengthen weak tests before changing unclear behavior.

**Guideline.** Keep focused defensive checks even when today’s caller
validates. If a safeguard moves, show who provides it and how to verify it.
Check language semantics. Refactor enough to avoid new debt. Keep unrelated
cleanup separate unless maintenance is the assignment.

### 5. Count the ongoing cost

**Rule.** Identify who runs, monitors, upgrades, supports and recovers the
solution. Compare lower-overhead alternatives. More work can be justified.

**Guideline.** Make the intended path easiest. Treat shortcuts as permanent.
Balance delivery, safety, clarity, flexibility and performance. Measure the
bottleneck under representative load when practical. If evidence could
change the choice, the author can compare minimal disposable implementations
in isolation under equivalent conditions. Record behavior, failure modes,
readability, complexity, performance, limits and decision impact. Discard
the trial safely. Never ship it.

### 6. Get approval for significant complexity

**Rule.** Before introducing new operating duties, lasting contracts,
costly reversals or other significant complexity, explain the need,
alternatives, why simpler options fall short, recurring cost and consequences
of doing nothing. In a proposal, say explicitly which decision needs the
user’s approval before implementation. When building, confirm that approval
covers the change before proceeding. The user can override your judgment.
Review advice grants no authority. Ask only for missing approval. Continue
independent work, minor reversible simplifications and appropriate reuse
within scope.

## Apply only what matters

Compare options internally, including during implementation. Skip equivalent
choices. When building, test a plausible mistake where the
consumer observes the outcome, including failure and recovery. Revisit the
decision if evidence changes. Lead with the result, checks and uncertainty.
For approval or consequential decisions, show the deciding tradeoff,
accepted downside and what evidence would change the choice.

## One last look

Read the final diff against the request. Remove accidental layers. Trace
a real failure from the consumer to recovery. Check that the runtime
supports every new safeguard and that ordinary work can still complete.
Keep meaningful tests and independent review. A typo fix does not need
a retry service. Report unrelated risks separately.
