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

## Load the assigned perspective

The facilitator selects roles from the canonical table in
[perspectives](references/perspectives.md). Supply the table and only the
assigned persona file to each reviewer, including its original duties. Use
legacy mappings when needed. Keep common evidence, role verification,
required specialists and consumer feedback intact. Load the full catalog
when selection is ambiguous. Never drop a required seat to save tokens.

Use the [persona template](assets/persona.md) in the existing assignment.
Pass material findings, evidence gaps and dissent into synthesis even
when only one reviewer raised them.

## Progress check

Track this compact checklist in working notes for a multistep review; do not
insert it into audience-facing artifacts:

- [ ] Purpose, depth, target and next checkpoint identified.
- [ ] Required coverage and stable evidence ready, or gaps declared.
- [ ] Required independent assessments valid and collected.
- [ ] Findings reconciled; round budget and escalation checked.
- [ ] Final version, evidence limits and next action reported.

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

## Challenge the engineering decision

Start with the simplest complete solution a maintainer can understand.
A short function can still do too much.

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
   Keep clearance pending for unresolved blockers and continue authorized
   repairs and independent work. Escalate only choices, authority or evidence
   the responsible party must supply. Never reset a review to seek agreement.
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
