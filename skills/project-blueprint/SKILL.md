---
name: project-blueprint
description: >-
  Define or change a software project's durable intent, requirements,
  architecture and operating documentation. Use when starting a project,
  comparing architectural options, recording engineering principles, reconciling
  accepted decisions, assessing readiness for a specific increment, documenting
  existing architecture, tracing a change across PRDs, decisions, specs and
  CALM, or building a local project handbook. Skip routine edits and coding
  tasks that leave requirements, contracts and architecture unchanged.
---

# Project Blueprint

1. For design and readiness work, follow the
   [architecture process](references/process.md). Start at the first uncertain
   step. Establish the user outcome, inspect existing evidence and identify
   the decision that changes behavior. Ask only for unresolved choices that
   need owner judgment. Carry out requested independent work when authorized.
   If that work also lacks a prerequisite, name exactly what is missing.
2. Select artifacts using [authoring guidance](references/authoring.md). Open
   the full template for every artifact you create or materially change.
   Complete applicable sections with concrete behavior, references, and checks.
   Record material gaps with their consequence, responsible role, and next
   check.
3. For a choice, give numbered options and a recommendation with its tradeoff,
   even in an opening sketch. Label advice separately from owner acceptance.
   Use the authoring guidance for optional trials and engineering principles.
   Reconcile only the decided scope. Answer readiness questions without edits,
   naming the next decision and missing proof for the requested increment.
4. For architecture work, read [the CALM workflow](references/calm.md).
   Distinguish candidate, accepted, source-inspected, and observed states.
   Compare material alternatives in a proposal, retain the accountable person's
   disposition in a decision record, and bind approval and observation to the
   exact artifacts they cover.
5. For a handbook, use [the build contract](references/handbook.md). Validate
   CALM and the project-context decorator, then build local HTML with pinned
   Docify and Eleventy using the project's own inputs. If tooling is
   unavailable, preserve source drafts and name the checks that remain unrun.
6. For interface, failure or delivery work, use
   [contracts and verification](references/verification.md). Trace a user
   action through its contract and CALM elements to observable effects.
   Review content against the template, check links and revision claims, and
   state what the checks establish.

Markdown requirements, exact interface contracts, CALM state, and verification
have distinct authorities. Project owners approve decisions. Establish deployed
state from observations covering the modeled scope. Leave unsupported claims
pending. A narrow request may need only one change to an existing document.
