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

What breaks if we leave this alone? Trace one consumer through the current
behavior. Check the project’s constraints, existing capabilities and prior
decisions. A convincing bug report can still recommend the wrong fix.
For a proof of concept, build only what tests the open question. Leave
extra controls out until the trial shows why someone needs them.

For examples, see [validation](references/examples.md#follow-the-consumer),
[testable boundaries](references/examples.md#put-a-boundary-where-it-helps),
[tool selection](references/examples.md#choose-the-batch-tool-from-the-work),
[scratch trials](references/examples.md#test-the-deciding-difference),
[caching](references/examples.md#ask-what-the-cache-is-for),
[operational controls](references/examples.md#decide-whether-to-add-a-control),
and [migration](references/examples.md#make-the-migration-easier-to-follow).

## Engineering principles

Follow the rules. Guidelines are defaults. Depart from a guideline when
the circumstances warrant it. Explain exceptions that affect the decision.

1. **Guideline.** Default to the simplest complete solution a maintainer can
   understand. A shorter diff can be harder to follow. Check what the
   reader must understand, what the code does behind the scenes and what
   someone will have to operate. Each behavior needs a reason.
2. **Rule.** Before introducing significant complexity, show the need,
   alternatives, why simpler approaches fall short, recurring cost and
   consequences of doing nothing. Obtain user approval. The user can override
   your judgment. Review advice grants no authority. Proceed independently with
   minor reversible simplifications and clearly appropriate reuse in scope.
3. **Guideline.** Put necessary complexity where people have the information,
   authority and ability to maintain it. Identify work added, eliminated or
   shifted and who inherits it. If you remove a safeguard, show who still
   meets the requirement and how to verify it. Trace the surrounding calls.
   Can an earlier decision, a different order or a better return value
   eliminate work? Keep validation at every boundary that needs it.
4. **Rule.** Understand the purpose, workload, lifespan and expected evolution
   of the work.
5. **Rule.** Identify the human or software consumer and the outcome they need.
   Implementer convenience counts only when the implementer is a consumer.
6. **Guideline.** Establish a credible problem or risk. Challenge the proposed
   remedy separately. Trace callers, contracts and existing safeguards.
   Before escalating a concern, show how the failure could happen and who
   it affects. Label missing evidence and say what would settle the question.
   Refine functional and nonfunctional requirements. Ask
   targeted questions when missing constraints change the choice. A prototype
   can answer a question before production targets exist.
7. **Guideline.** Balance delivery speed, clarity, performance, safety,
   flexibility and maintenance for this situation. Before giving up a
   requirement, check whether both needs can be met. A default can serve
   everyday use while an explicit action handles an occasional need.
   Keep existing access limits in place. If who can take that action is
   unclear, flag the open question.
   If the requirements really conflict, explain what each choice gives up
   and leave any unresolved priority to the decision owner.
8. **Guideline.** Respect responsibilities. Reuse what fits. Decide whether an
   existing component should take on new work or whether it belongs elsewhere.
   Share a rule when its consumers need to change together. Keep behavior easy
   to separate when it has a different owner or a known retirement date.
   Prefer explicit code when a layer hides who makes a decision. Let the
   component that knows whether repeating an operation is safe own retries.
9. **Guideline.** Inspect the project’s capabilities and nearby code first.
   Follow language conventions and verify uncertain runtime behavior.
   Prefer suitable existing tools,
   platform features, standard libraries and dependencies. Justify new
   dependencies and their upkeep. Form an independent proposal before
   suggesting cross-project comparisons. Ask permission for broader research
   and continue independent work.
10. **Rule.** Choose the right size. Consider configuration, a function,
    workflow, library, module or monolith. Justify a separate service with
    needs such as isolation or independent scaling. Modules can share a
    deployment.
11. **Rule.** Make changes easy to understand and test. Testability alone can
    justify an abstraction with one implementation. Preserve correctness,
    contracts, validation, accessibility, security and recovery. When
    behavior looks odd, check what callers and tests expect. Strengthen
    weak tests before changing behavior you do not understand.
12. **Rule.** Account for who runs, monitors, upgrades, supports and recovers
    the solution. Compare lower-overhead options. Higher operating costs can be
    worthwhile.
13. **Guideline.** Leave room for intended evolution without speculative
    features. A disposable proof, a single-purpose library and an evolving
    platform need different kinds of flexibility.
14. **Guideline.** Find the bottleneck. Measure representative workloads when
    practical. Include the paths that benefit and those that pay for the
    change. Explain meaningful gains, uncertainty and the cost in simplicity
    to the owner or reviewers.
15. **Guideline.** Make the right path the easiest. Under delivery pressure,
    someone who has forgotten the design should find it easier to follow than
    to copy a legacy shortcut.
16. **Guideline.** Assume later never happens. Treat shortcuts as permanent.
    Compare their consequences and repeated use with doing the known work now.
    Refactor enough to avoid making the change harder to maintain or test.
    Keep unrelated improvements separate and optional. When maintenance
    is the assignment, pursue it within the agreed scope.
17. **Guideline.** Name the uncertainty that could change the decision. If a
    quick trial can settle it, the author can compare minimal implementations
    in isolation under equivalent conditions. Check relevant behavior, failure
    paths, readability, complexity and performance. Record the limits and how
    the result affects the choice. Safely discard the scratch code. Never ship
    it. Skip the trial when it cannot change the decision.

## Decide and verify

When [writing and testing code](references/writing-code.md), trace the
behavior a caller relies on. Keep the facts that make an operation safe
close enough to check together. Before simplifying, ask which assumptions
changed and which guarantees still matter. For a meaningful behavior change,
identify a plausible mistake and check whether existing or proposed tests
would expose it at the right boundary.

Use the [code examples](references/code-examples.md) for decisions about
error types, retries, parsing, write order and runtime defaults. Check the
assumptions beside each example before applying it.

1. Identify what success looks like. Separate observed behavior from
   assumptions. Check who depends on unusual behavior before removing it.
2. For materially different options, always use the
   [scorecard](references/scorecard.md) internally, including choices that
   arise during implementation. Skip equivalent one-liners. Show a concise
   comparison for approval or a consequential explanation.
3. Treat a new operating responsibility, lasting contract or costly reversal
   as significant. Confirm that user approval covers the added complexity.
   Ask only for missing approval. Continue independent work while waiting.
   Respect existing constraints and permissions throughout.
4. Make the bounded change within authority. Test the outcome where the
   consumer observes it, including relevant failure and recovery paths.
   If evidence changes the decision, revisit it. Report what changed,
   what you verified and any material uncertainty. Lead with the decision.
   Match detail to the stakes. For a routine fix, the result and the check
   usually suffice. For a consequential choice, show the deciding tradeoff
   and any unresolved risk. Leave the rest of the scorecard internal.
