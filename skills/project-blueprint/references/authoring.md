# Select and complete the artifacts

## Contents

- [Artifact selection](#artifact-selection)
- [Engineering principles](#engineering-principles)
- [Compare alternatives](#compare-alternatives)
- [Scratch trials](#test-consequential-decisions-with-scratch-prototypes)
- [Decision reconciliation](#reconcile-an-accepted-decision)
- [Incremental readiness](#report-incremental-readiness)

## Artifact selection

Follow the project's paths, vocabulary and approval process. Use the defaults
below where the project has no convention. A small clarification can stay in
one document.

Fill in the front matter and replace sample IDs, bracketed prompts and example
links such as `https://example.invalid/replace-me`. Preserve existing IDs.
Remove unused examples and author instructions from the finished document.
Describe the key handoff or failure in text beside each diagram so readers
can follow the design without rendering it.

A functional requirement (FR) describes behavior. A non-functional requirement
(NFR) defines a quality the system must meet. Group NFRs by performance,
reliability, observability, maintainability and security (P.R.O.M.S.).

| Template | Default path | What it needs to establish |
| --- | --- | --- |
| [PRD](../assets/templates/prd-template.md) | `docs/prds/001-<subject>.md` | Enduring intent, measurable outcomes with metric or report links, scope, rules and guidelines, stable FR and NFR anchors, and evidence owners. Summarize P.R.O.M.S. NFRs in the table and detail targets, conditions, acceptance criteria, or measurement gaps. |
| [Architecture proposal](../assets/templates/architecture-proposal-template.md) | `docs/proposals/architecture/<subject>.md` | Baseline evidence and scope, comparable alternatives, comparable diagrams of relevant options and any known baseline, requirement fit, failure behavior, tradeoffs, rollout, and rollback. |
| [Decision record](../assets/templates/decision-record-template.md) | `docs/decisions/<number>-<subject>.md` | Who decided, what happened to each option, why, where the decision applies, and any conditions or fallback. Supports product, engineering, and architecture decisions. Link proposals where relevant. |
| [Implementation spec](../assets/templates/implementation-spec-template.md) | `docs/specs/implementation/<subject>.md` | Concrete responsibilities, behavior, exact service contracts, package/class/method interfaces, a separate datastore inventory, invariants, compatibility, failure cases, diagrams as needed, executable verification, and relevant rollout or recovery. |
| [Delivery plan](../assets/templates/delivery-plan-template.md) | `docs/delivery/plans/<id>-<subject>.md` | Sequence work by verified prerequisites and identify blockers. |
| [Feature](../assets/templates/feature-template.md) | `docs/delivery/features/<id>-<subject>.md` | Group related stories around a shared outcome. |
| [User story](../assets/templates/user-story-template.md) | `docs/delivery/stories/<id>-<subject>.md` | Define one useful action and its acceptance criteria. |
| [Task](../assets/templates/task-template.md) | `docs/delivery/tasks/<id>-<subject>.md` | Define one change or check and the evidence it needs. |
| [Runbook](../assets/templates/runbook-template.md) | `docs/runbooks/<procedure>.md` | Trigger, prerequisites, exact operation links and actionable instructions, expected outputs, choices for each result, safe retry or resume, escalation, and observable recovery criteria. |
| [Tech stack guide](../assets/templates/tech-stack-guide-template.md) | `docs/guides/tech-stack.md` | Defaults by use case for languages and frameworks, datastores, integrations, and hosting. Explain fit, when to avoid choices, alternatives, ownership, and any unresolved defaults. |
| [Design pattern](../assets/templates/design-pattern-template.md) | `docs/patterns/<pattern>.md` | Problem, applicability, mechanism, invariants, failure tradeoffs, a concrete worked example, and adoption with evidence scope. |

Read exact interface specs with the owning code or in the established contracts
directory. Link the relevant OpenAPI operation, event definition, migration,
schema, or source signature. Cite existing CI runs, rollout records, or
observations in the owning spec or runbook.

Use evidence proportional to the scope. Give each applicable section concrete
responsibilities, decision criteria, expected outputs, or operator steps. Cite
repository evidence, state assumptions, or identify a planned check. Omit
optional sections outside scope. For implementation questions, use a checkbox, a
responsible role, a resolution method, and a linked answer.

Use PRD 001 to identify which linked artifacts the project needs. Later PRDs
link stable intent and principles where they already live. Routine elaboration
can update the affected spec, runbook, or model. Revisit the decision if a
change affects an accepted choice. Use related-artifact sub-lists when there are
multiple records of the same kind.

## Engineering principles

Capture durable engineering rules and guidelines once in the project's
established principles section or PRD 001. Link the stable ID from affected
proposals, specs and applicable CALM projections. Keep implementation mechanisms
in patterns or specs. A repeated preference is a candidate until the owner
adopts it. Preserve scope and exceptions.

Replace vague advice like “make upgrades reliable” with an observable rule such
as “after a failed upgrade the previous version must still start.” Name the
reason, affected installers, who can grant exceptions and how to check
compliance. A reviewer can interrupt an upgrade and run the old binary in a
fresh process. Link the test result when available and label planned checks.

## Compare alternatives

Lead with the task and observable result. Number viable paths consistently
across new documents. Preserve existing identifiers and links. Separate
independent choices and say which can coexist. Distinguish a recommendation from
a disposition. For a proposed check, identify the tool, trigger, failure and
consequence. Cite the relevant configuration or workflow and label unverified
claims.

Diagram the decision at comparable scope. For example, trace a release from tag
through the publication boundary to a verified download. Show a known existing
workflow. If absent or unobserved, explain the evidence gap and show proposed
paths only. Keep rejected paths in proposal and decision history.

## Test consequential decisions with scratch prototypes

Consider a small experiment when an unresolved question could change a
consequential decision and a disposable prototype can answer it at reasonable
cost. Name the question and what result would affect the choice. Skip the
experiment if the result cannot affect the choice.

Prefer the project's ignored scratch area, or use
`.scratch/blueprint/<decision>/<run>/` at the repository root with a fresh
directory per run and one subdirectory per option. Keep it separate from
production packages, build inputs and release artifacts. Before writing, from
the root run `git check-ignore -q -- .scratch/blueprint/DEC-001/run-01/` and
`git ls-files -- .scratch/blueprint/DEC-001/run-01/` with the actual paths.
Both checks must exit zero. The second must print no tracked files. Verify
the actual files are ignored before staging any project changes. If needed, add
a narrow anchored rule such as `/.scratch/blueprint/` to the local Git exclude
file located by `git rev-parse --git-path info/exclude` when authorized, then
recheck. If isolation or exclusion is uncertain or the project is outside Git,
use a fresh OS temporary directory outside the checkout. Use sanitized inputs
and local substitutes for external writes. Keep code, data and logs out of
commits.

Run equivalent workloads against the viable options using realistic inputs,
comparable conditions, and relevant concurrency and failure cases.

As results arrive, update the optional proposal evidence table. What failure
could a passing happy path or unchanged total hide? Compare exact IDs and
effects after reopening for recovery, or calling code and invalid states for
interfaces. Separate measured conclusions from judgment. If two options change
both language and engine, the timings cannot isolate either factor.

Summarize the setup, versions, measured results, limitations, and effect on the
choice or shortlist in the decision record. Retain enough detail to interpret
the result after scratch cleanup. Link only durable, shareable evidence. Keep
unresolved questions visible and qualify claims to the conditions tested.

## Reconcile an accepted decision

1. Confirm who decided, where that is recorded, exact scope, conditions and
   revision. Pending recommendations close nothing. A draft spec can contain an
   accepted interface while its other choices remain open.
2. Search by IDs, option names and links across the proposal, PRDs, open
   questions, specs, CALM snapshots, decorators and handbook sources. For each
   possible conflict give the source location, reason and proposed action.
   Preserve historical comparisons and flag unclear authority for the owner.
3. Within edit authority, link the outcome at the top of the proposal and
   resolve only matching questions with a linked answer. Keep remaining
   experiments and release checks open. Preserve approved history and follow the
   project's amendment process. Follow the CALM workflow before refreshing
   projections. Check links and regenerate affected views from source when
   authorized. A successful render cannot establish agreement.

## Report incremental readiness

Name the increment and checkpoint. Cite accepted choices and their limits. State
whether work is blocked, has no known blockers, or lacks enough evidence to
tell. Lead with the next blocking choice or check. Group the rest by owner
decisions, implementation evidence and later release checks. Give each item's
source, owner (or unknown), next action and what it blocks. A pending install
trial may gate release while leaving build design settled. Surface conflicting
sources and unknown dependencies. Derive the answer on demand without creating
another backlog or granting authority to start work.
