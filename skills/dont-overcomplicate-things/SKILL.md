---
name: dont-overcomplicate-things
description: >-
  Guides engineering decisions from discovery through architecture, code,
  tooling and operations. Use when asked “Do we need this?”, “Can we simplify
  this workflow?” or “Is this overengineered?”, or when choosing a design,
  investigating a proposed fix or weighing dependencies and performance.
  Use it when simplifying code, choosing error or retry behavior,
  deciding what to extract or reuse, or
  choosing how a test will catch a defect.
  Skip factual lookups, translation and mechanical edits with no engineering
  choice. This skill does not conduct independent reviews.
license: Apache-2.0
---

# Don’t Overcomplicate Things

Start with the simplest complete solution a maintainer can understand.
A short function can still do too much.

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

Compare materially different options internally with the
[decision questions](references/scorecard.md), including during implementation.
Skip equivalent choices. When building, test a plausible mistake where the
consumer observes the outcome, including failure and recovery. Revisit the
decision if evidence changes. Lead with the result, checks and uncertainty.
For approval or consequential decisions, show the deciding tradeoff,
accepted downside and what evidence would change the choice.

- For architecture, tooling or migration, see [worked examples](references/examples.md).
- For implementation and test design, see [writing and testing code](references/writing-code.md).
- For errors, retries, parsing, ordering or defaults, see [code pairs](references/code-examples.md).
