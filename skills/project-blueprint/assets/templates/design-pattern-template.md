---
title: "[Pattern name]"
scope: "[Where this pattern applies]"
owner: "[Maintaining team]"
status: draft
---

# [Pattern name]

## Problem

[Describe the recurring situation and what goes wrong without a deliberate
design.]

## When to use it

- [Workload, constraint, or failure mode that makes this pattern useful]

## When to avoid it

- [Condition where a simpler design or another pattern fits better]

## Design

[Describe the participants, their responsibilities, and the mechanism that makes
the pattern work. Name the guarantees and assumptions.]

| Participant | Responsibility | Contract or invariant |
| --- | --- | --- |
| [Component or role] | [What it owns] | [What must remain true] |

### Optional architecture or sequence diagram

[Link a CALM model or flow if one already explains the pattern. Otherwise, use a
diagram for the boundary, sequence, or failure path that matters. Replace or
remove this example.]

```mermaid
flowchart LR
    A["Producer"] --> B["Durable handoff"]
    B --> C["Consumer"]
```

## Failure behavior and tradeoffs

| Scenario | What happens | Required safeguard or verification |
| --- | --- | --- |
| [Failure, retry, or partial completion] | [Effect on callers and state] | [What the implementation must do or prove] |

[Explain the cost of the pattern, including any relevant operational burden or
effect on performance, reliability, or security.]

## Worked example

[Follow one request through the pattern and show what happens if a handoff
fails. Link the relevant CALM elements, contracts, code, checks or runbook.
Label illustrative examples so readers can distinguish them from adoption.]

## Where it’s adopted

| Platform or service | Use case and scope | Variation or lesson | Source and last verified |
| --- | --- | --- | --- |
| [Platform or service] | [Where the pattern is used] | [Local adaptation, operational lesson, or known limit] | [CALM model, deployed configuration, or implementation evidence](https://example.invalid/replace-me) · [Date or revision] |

Record proposed uses separately from observed adoption. State what the linked
source establishes, especially when source inspection is the only evidence
available.

## Related guidance

- [Tech stack guidance](https://example.invalid/replace-me) — [Supported
  implementations]
- [CALM pattern or standard](https://example.invalid/replace-me) — [Constraints
  that can be checked against the model]
- [Decision record or policy](https://example.invalid/replace-me) — [Rationale
  or binding requirement, if applicable]
- [Alternative pattern](https://example.invalid/replace-me) — [When it fits
  better]
