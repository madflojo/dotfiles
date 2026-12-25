---
name: engineering-tribunal
description: Conducts independent adversarial reviews of proposals, decisions, code, UI, writing, and readiness claims. Applies when a tribunal or independent review is requested, policy requires a review checkpoint, or a substantive proposal needs review before user choice or approval. Selects one reviewer or a full panel and supports up to three review rounds.
---

# Engineering Tribunal

Improve a proposal before human choice/approval, or assess an artifact before its
next checkpoint. Review advice is neither verification nor approval. Keep this
skill usable without personal AGENTS files or a particular sub-agent API.

## Route before dispatch

Read [routing](references/routing.md) to choose independently:

- **Purpose:** decision (compare meaningful options) or artifact (assess criteria).
- **Depth:** focused (one independent reviewer) or full panel (at least three).
- **Evidence claim:** exploratory discussion or readiness for a named checkpoint.

Applicable project rules and explicit user scope take precedence. Preserve their
minimum level, specialists, authority, and exceptions. Use skill defaults only
where those rules are silent. Do not force a decision panel for every material
artifact. Do not treat early clarification or rough collaboration as approval.

For concrete request/output pairs, read [examples](references/examples.md) when
choosing a route or shaping the result.

## Progress check

Track this compact checklist in working notes for a multistep review; do not
insert it into audience-facing artifacts:

- [ ] Purpose, depth, target and next checkpoint identified.
- [ ] Required coverage and stable evidence ready, or gaps declared.
- [ ] Required independent assessments valid and collected.
- [ ] Findings reconciled; round budget and escalation checked.
- [ ] Final version, evidence limits and next action reported.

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

## Challenge the engineering decision

At existing checkpoints, apply the principles above to engineering choices.
Include the engineering principles and [scorecard](references/scorecard.md)
in the reviewer brief as assessment criteria. Reviewers remain read-only.
The author seeks any required approval. Keep the same roster and depth.

Compare materially different options independently of the author’s ratings.
For artifacts, assess the actual decisions against the stated criteria.
Skip trivial choices and unrelated writing. Show a concise comparison for
approval or consequential explanations. Focus on the evidence that changes
the decision. Keep routine findings brief.

## Conduct the review

1. Frame intent, question, target/revision, criteria, constraints, alternatives
   for decision purpose, evidence gaps, actual authority, and next checkpoint.
   Establish a due event and bounded replacement policy.
2. Select distinct reviewer instances through [selection and
   RACI](references/selection.md), using relevant [perspectives](references/perspectives.md).
   Use exact catalog title/ID pairs and a separate task focus. Retain the work
   preset defaults and add required specialists; never substitute away a default.
   Validate names, coverage, qualification/context basis, independence and conflicts.
   Never count one instance as several panel seats or invent credentials.
3. Gather existing consumer feedback and define the next consumer checkpoint.
   Expert inspection and simulated humans cannot replace actual required
   consumer evidence. Readers' tasks and missing observations belong in scope.
4. Run proportional [preflight](references/preflight.md). A focused review may
   use a compact identifiable brief. Full panels use the retained common
   [packet](assets/review-packet.md), source snapshots/manifest, and separately
   recorded SHA-256. Preserve all versions and keep outcomes outside the packet.
5. Give fresh, read-only reviewers the target, shared evidence, relevant lenses,
   [reviewer contract](references/reviewer-contract.md), and
   [assessment format](assets/assessment.md). Exclude author reasoning history
   and same-round peer conclusions. Reviewers do not spawn reviewers. Collect
   every required valid assessment before exposing peer conclusions.
6. Synthesize findings against criteria, preserving dissent and individual
   recommendations. Separate severity, blockers, preferences, and unknowns.
   The author makes authorized corrections; reviewers never edit the target.
7. Follow [rounds and consensus](references/rounds.md): review, modify, review,
   modify, review; stop early on agreement, at most three substantive rounds.
   Re-review changed content and effects against complete revised context.
   Escalate unresolved findings or preference/authority choices; never reset
   the lifecycle merely to obtain agreement.
8. Report the assessed version and named next checkpoint with the
   [synthesis format](assets/synthesis.md). Show substantive changes, unresolved
   choices, risks, consumer status, and actual checks. Reuse an overlapping
   review only for unchanged target/criteria/evidence; design review does not
   replace final code/UI/writing review.

If the skill's tools are unavailable, disclose the limitation. Direct analysis
may help, but cannot satisfy required independent coverage or invent a panel.
Do not infer publication, deployment, contact, or approval authority from review.

## Applying this workflow to itself

The parent facilitates against a retained version. Reviewer agents assess that
version without recursively invoking panels. Keep evaluation records outside
the skill target. Fresh-agent execution supports agent-consumer claims only;
inspect real rendered artifacts or report the limit for human-facing claims.
When maintaining this skill, follow [evaluation guidance](references/evaluation.md)
with the [scenarios](evals/scenarios.json). Keep expected answers out of consumer
prompts and record actual executions; a scenario list is not passing evidence.
