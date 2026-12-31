---
name: project-blueprint
description: >-
  Guides software architecture decisions and maintains linked requirements,
  proposals, decision records, specifications, runbooks and CALM models. Use
  when working on project discovery, PRDs, engineering principles,
  feature verification maps, unresolved decisions across sessions,
  architecture tradeoffs, contract changes, decision follow-up, delivery plans,
  user stories, acceptance criteria, delivery readiness or local HTML handbooks.
  Skip routine coding, copy edits and correspondence that leave
  requirements, contracts, architecture and operating procedures unchanged.
---

# Project Blueprint

Start with the result the user needs. Inspect the repository's conventions,
existing decisions, code, contracts and evidence. Respect the requested scope.
For discussion or review only, leave files unchanged.

## Choose the task

- **Start or change a design.** Follow the [architecture process](references/process.md).
  Walk through one user action and one failure. Identify the first unresolved
  choice and continue independent work within the user's authorization.
- **Resume a decision or verify a feature.** Use the
  [decision and verification maps](references/maps.md) for cross-session
  questions, runnable user journeys and checks for misleading success.
- **Write or revise a document.** Use the [authoring guide](references/authoring.md)
  for artifact selection, engineering principles and optional experiments.
  Open the matching template below for each new or materially changed
  document. Read it in full.
- **Model the architecture.** Use the
  [Common Architecture Language Model (CALM) workflow](references/calm.md).
  Link architecture elements to the requirements and contracts they implement.
- **Define an interface.** Follow
  [contracts and verification](references/verification.md) from the caller's
  request through durable effects, failure, recovery and acceptance checks.
- **Plan delivery or revise a story.** Use the
  [delivery guide](references/delivery.md) to connect requirements and decisions
  to user outcomes, tasks, dependencies and proof. Use
  [contracts and verification](references/verification.md) for boundary checks.
- **Assess readiness.** Give a [read-only assessment](references/authoring.md#report-incremental-readiness)
  of the requested increment. Lead with the next blocking choice or check.
- **Build the handbook.** Follow the [local build instructions](references/handbook.md).
  Use the bundled CALM and Eleventy tools. Validate the project-context
  decorator when supplied. If tools are unavailable, preserve the source
  drafts and name the checks that remain unrun.

## Choose a template

- [Product requirements document (PRD)](assets/templates/prd-template.md)
  for enduring intent, scope, outcomes and requirements. Start a new project
  with PRD 001. For existing work, update only affected sections.
- [Architecture proposal](assets/templates/architecture-proposal-template.md)
  to compare viable designs and their consequences.
- [Decision record](assets/templates/decision-record-template.md) for the
  choice, authority, rationale and conditions across product or engineering.
- [Implementation specification](assets/templates/implementation-spec-template.md)
  for behavior, interfaces, data and verification.
- [Delivery plan](assets/templates/delivery-plan-template.md) to
  sequence work by verified prerequisites and identify blockers.
- [Feature](assets/templates/feature-template.md) to
  group related stories around a shared outcome.
- [User story](assets/templates/user-story-template.md) to
  define one useful action and its acceptance criteria.
- [Task](assets/templates/task-template.md) to
  define one change or check and the evidence it needs.
- [Runbook](assets/templates/runbook-template.md) for an operator task.
- [Tech stack guide](assets/templates/tech-stack-guide-template.md) for
  supported defaults by use case.
- [Design pattern](assets/templates/design-pattern-template.md) for a
  reusable design, its limits and evidence of adoption.

## Check the result

1. For a choice, number the options and recommend one with its tradeoff,
   even in a sketch. If evidence cannot support a preference, explain what
   would distinguish the options. Ask the owner only for judgments that
   remain unresolved.
2. Keep recommendations separate from owner approval. On acceptance,
   [reconcile the decided scope](references/authoring.md#reconcile-an-accepted-decision).
   Preserve conditions, exceptions and the exact approved revision. Source
   inspection alone cannot establish deployment.
3. Trace each affected requirement to its owning contract or decision,
   relevant CALM elements and available evidence. Check the applicable
   template sections, links and revision claims. Correct discrepancies
   within scope and repeat affected checks. For each material gap, state
   the consequence, responsible role if known and next check.
