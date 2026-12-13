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
