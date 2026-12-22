---
name: project-blueprint
description: >-
  Define or change a software project's durable intent, requirements,
  architecture and operating documentation. Use when starting a project,
  comparing architectural options, recording engineering principles, reconciling
  accepted decisions, assessing readiness for a specific increment, documenting
  existing architecture, tracing a change across PRDs, decisions, specs and
  CALM, or building a local project handbook.
---

# Project Blueprint

1. Establish scope and inspect the repository's conventions, existing artifacts,
   code, contracts, and evidence. Start a new project with PRD 001. In an
   existing project, revise affected sections and models in place.
2. Select artifacts using [authoring guidance](references/authoring.md). Open
   the full template for every artifact you create or materially change.
   Complete applicable sections with concrete behavior, references, and checks.
   Record material gaps with their consequence, responsible role, and next
   check.
3. Use the authoring guidance for numbered alternatives, optional scratch
   comparisons, and checkable engineering principles. On acceptance, reconcile
   only the decided scope. For readiness questions, report the next decision and
   outstanding evidence for the requested increment without changing files.
4. For architecture work, read [the CALM workflow](references/calm.md).
   Distinguish candidate, accepted, source-inspected, and observed states.
   Compare material alternatives in a proposal, retain the accountable person's
   disposition in a decision record, and bind approval and observation to the
   exact artifacts they cover.
5. For a handbook, use [the build contract](references/handbook.md). Validate
   CALM and the project-context decorator, then build local HTML with pinned
   Docify and Eleventy using the project's own inputs. If tooling is
   unavailable, preserve source drafts and name the checks that remain unrun.
6. Trace affected requirements through their decision or spec, corresponding
   CALM elements, and available verification. Review content against the
   template, check links and revision claims, and state what the checks
   establish.

Markdown requirements, exact interface contracts, CALM state, and verification
have distinct authorities. Project owners approve decisions and observe state.
Leave unsupported claims pending. A narrow request may need only one change to
an existing document.
