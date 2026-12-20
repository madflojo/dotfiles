---
name: technical-writing
description: >-
  Drafts, edits, and reviews technical documentation using concrete examples
  and evidence checks. Applies only to technical outputs such as ADRs, RFDs,
  PRDs, architecture blueprints, design specifications, API references,
  README instructions, and runbooks. Does not apply to personalized
  correspondence, emails, messages, media, social posts, blogs, articles,
  books, newsletters, talks, or marketing, even on technical subjects.
  For mixed requests, it applies only to the technical documentation.
license: Apache-2.0
---

# Technical writing

Select this skill by the requested output. A blog post based on an ADR,
a book chapter about APIs, and an email explaining a design are outside
scope. A runbook derived from an article is in scope. Leave correspondence,
media, and editorial content to their own style guidance.

## Load the applicable guidance

Use only the files bundled here for writing guidance. Resolve links from
this directory. Do not fetch style guides or load another skill for these
rules. Use the supplied project material for facts and local conventions.

1. Identify the output, reader, task, and requested editing scope. Inspect the
   project template, terminology, document status, and supplied evidence.
2. Use [writing rules](references/style.md) and
   [evidence and review](references/evidence.md) for every task. For a narrow
   edit, use their contents lists to select relevant sections.
3. Read the matching guide below. Combine guides only for sections that
   serve different purposes. Keep the project structure where one exists.
4. Apply the rules to the supplied facts. Each example assumes a hypothetical
   source supports the details in the correction. Never infer missing facts
   from the incorrect wording or copy example values into a document.
5. Run the final checks in the evidence guide. Correct any discrepancies and
   recheck the affected passages. For review requests, report findings
   without editing unless the user also requests changes.

| Requested output | Read |
| --- | --- |
| ADR, RFD, or design decision | [Decisions and discussion](references/decisions.md) |
| PRD, requirements, or acceptance criteria | [Requirements](references/requirements.md) |
| Architecture blueprint or system design | [Architecture](references/architecture.md) |
| API, configuration, or other reference material | [Reference documentation](references/reference.md) |
| Runbook, setup guide, troubleshooting, or README instructions | [Procedures](references/procedures.md) |

For other technical documentation, apply the two shared guides and the
closest relevant sections. For terminology choices or dense prose, use
[vocabulary and revision examples](references/vocabulary.md).
