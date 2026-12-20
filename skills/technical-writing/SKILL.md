---
name: technical-writing
description: >-
  Use only when drafting, editing, or reviewing technical documentation such
  as ADRs, RFDs, PRDs, architecture blueprints, design specifications, API
  references, README instructions, and runbooks. Do not use for personalized
  correspondence, emails, messages, media, social posts, blogs, articles,
  books, newsletters, talks, or marketing, even on technical subjects.
  For mixed requests, apply only to the technical documentation.
license: Apache-2.0
---

# Technical writing

Select this skill by the requested output. A blog post based on an ADR,
a book chapter about APIs, and an email explaining a design are outside
scope. A runbook derived from an article is in scope. Leave correspondence,
media, and editorial content to their own style guidance.

## Start with the reader's task

Identify the intended reader and what they need to decide, implement,
verify, or recover. Check the supplied evidence, existing terminology,
document status, and project template. Respect the requested editing scope.
For a review, report specific passages, their effects, and suggested fixes
without rewriting the document unless requested.

Lead with the decision, open question, requirement, or task. Use descriptive
headings so readers can locate a constraint or procedure without reading
every section. Adapt the following guidance to the document.

- **Architecture decision record (ADR).** State the status and decision or
  proposal. Connect the deciding constraint to the alternatives, tradeoffs,
  and consequences. Preserve the history of accepted decisions.
- **Request for discussion (RFD).** State the question, known constraints,
  options, and criteria. Identify what remains open for discussion.
- **Product requirements document (PRD).** Describe the user problem, scope,
  and observable outcomes. Distinguish acceptance criteria from implementation
  suggestions and measured results.
- **Architecture blueprint.** Identify component responsibilities, interfaces,
  and state ownership. Trace the relevant flow, including failure and recovery.
  Distinguish the current system from proposed changes.
- **Reference documentation and procedures.** Describe inputs, outputs,
  defaults, and errors where relevant. For procedures, put prerequisites and
  risks before the affected step. Give one action per step when practical,
  followed by the expected result and any necessary recovery instructions.

## Write with professional warmth

Help the reader succeed through direct, respectful language. Anticipate the
next question, explain unfamiliar behavior, and give a useful next step.
Avoid blame, jokes, sales language, and words such as “obviously” or
“simply” that can dismiss a difficult task.

- Use third person for formal analysis. Name the component or team performing
  the action. Use direct commands for instructions. Use passive voice when
  the actor is unknown or the result matters more.
- Write full forms such as “cannot” and “does not” throughout original prose.
  Preserve literal quotations, error messages, commands, code, and identifiers
  exactly, including any contractions they contain.
- Aim for 10–20 words per sentence. Treat this range as a guideline.
  Keep a condition with its consequence when splitting would obscure the
  relationship. Leave clear short instructions intact.
- Develop one topic per paragraph. Use transitions to explain sequence,
  cause, and contrast. Use numbered steps for ordered actions and tables
  for comparisons across common criteria.
- Choose familiar words that retain the exact technical meaning. Explain a
  necessary term through observable behavior on first use. Define unfamiliar
  abbreviations and use one name per concept throughout. Avoid idioms and
  ambiguous pronouns.

## Ground claims in evidence

Remove personal opinions and emotional judgments. Support recommendations
with a documented requirement, evidence, and the relevant tradeoff.
Attribute stakeholder positions when they explain a decision. Removing
“I think” alone can turn speculation into an unsupported claim.

Keep assumptions, proposals, requirements, observations, and decisions
distinct. Preserve obligation levels, units, negation, ordering, and
uncertainty. Place conditions and limitations beside the claim they qualify.
Link to supporting evidence when available. Flag missing information instead
of inventing measurements, approvals, causes, or requirements.

For example, suppose a proposed retry policy permits retries only for
idempotent operations. The client has a timeout, and the server outcome
is unknown. A technical explanation could read as follows.

> A timeout means the client stopped waiting for a response. The server may
> still have completed the operation. The proposal permits retries only for
> idempotent operations, where repeating the request has the same intended
> effect as sending it once.

## Check the result

Read the opening and headings alone. Can the reader find the task or
decision and tell whether it applies? Walk through the example or procedure
against the source. Check that the shorter wording still identifies who
does what, under which conditions, and how the reader can verify the outcome.
Remove repetition and check for contractions in original prose.

Consult the [source guide](references/sources.md) for the applicable
principles and how to resolve differences between the guides.
