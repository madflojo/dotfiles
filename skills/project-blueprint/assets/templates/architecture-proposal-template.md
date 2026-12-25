---
id: ARCH-PROP-001
title: "[Proposal title]"
status: draft
owner: "[Proposal owner]"
---

# ARCH-PROP-001 — [Proposal title]

## Decision needed

[Describe one real task and its expected result. What must the owner choose now,
what changes for the reader, and what stays the same?]

**Recommendation** — [Option number and name, decisive reason and condition that
could reverse it. If undecided, name the missing evidence.]

Once the owner decides, lead with **Outcome**. Link the decision record.
State what changed, what stayed the same and which conditions remain open.
Keep the original recommendation in the comparison history.

## Options at a glance

| Option | Approach | Observable consequence | Main benefit | Cost or risk | Candidate CALM model |
| --- | --- | --- | --- | --- | --- |
| [Option 1](#option-1) | [Name] | [Effect] | [Benefit] | [Tradeoff] | [Snapshot](https://example.invalid/replace-me) |
| [Option 2](#option-2) | [Name] | [Effect] | [Benefit] | [Tradeoff] | [Snapshot](https://example.invalid/replace-me) |
| [Option 3](#option-3) | [Name if viable] | [Effect] | [Benefit] | [Tradeoff] | [Snapshot](https://example.invalid/replace-me) |

Mark the recommended row or combination when there is one. Remove unused rows
and sections. Keep option numbers and heading links consistent. If options can
coexist, explain which parts can be combined.

## Requirements and constraints

| Source | What this choice must address |
| --- | --- |
| [PRD requirement or outcome](https://example.invalid/replace-me) | [Required behavior or outcome] |
| [Principle, standard, or constraint](https://example.invalid/replace-me) | [Applicable rule, guideline, or hard limit] |
| [Existing contract or decision](https://example.invalid/replace-me) | [Behavior or boundary that must be preserved] |

## Current architecture

[Describe the existing design, the scope of this proposal, and the limitation
driving the decision. Link the current CALM snapshot and name the environment
and evidence behind the claim. For a greenfield project, say that no current
implementation has been observed and show any relevant surrounding systems.]

### Affected architecture levels

| Level | Current CALM state | Proposed change or reason this level is unaffected | Driving requirement, proposal, or spec |
| --- | --- | --- | --- |
| 1. Platform | [Platform model](https://example.invalid/replace-me) | [Responsibility, rule, guideline, or dependency change] | [Source](https://example.invalid/replace-me) |
| 2. Service and deployment | [Workload model](https://example.invalid/replace-me) | [Workload, data store, deployment, or interaction change] | [Source](https://example.invalid/replace-me) |
| 3. Implementation | [Component model](https://example.invalid/replace-me) | [Internal boundary, behavior, data ownership, or contract change] | [Implementation spec, interface contract, or schema](https://example.invalid/replace-me) |

For a new system, mark the current state as unobserved. For an unaffected level,
a short reason is enough. Use the option block below to show how each
alternative changes the affected models.

### Current-state diagrams

Diagram the relevant existing design or workflow when known. If none exists or
the baseline is unobserved, explain which and omit the baseline diagram. Show
proposed paths at comparable scope. Use a system or container view for
boundaries and a sequence diagram for an interaction. Use both when the choice
depends on both. Prefer a diagram generated from the linked CALM snapshot when
it can show the necessary detail.

```mermaid
flowchart LR
    A["Caller"] -->|Existing interaction| B["Current system"]
    B --> C["Existing dependency"]
```

```mermaid
sequenceDiagram
    participant A as Caller
    participant B as Current service
    participant C as Current dependency
    A->>B: Request or event
    B->>C: Dependency call
    C-->>B: Result
    B-->>A: Outcome
```

## Detailed comparison

Compare meaningful alternatives. Include keeping the current design when viable.
Use the per-option block for each alternative. Keep the summary, requirement
fit, and at least one diagram or a reference to a shared diagram that identifies
this path. Keep other sections when they could affect the choice. If an omitted
area is material to the choice, record why it is inapplicable or what remains
unknown. Remove unused examples and empty placeholders.

## Option 1

[Name the option and explain how it works in a few sentences. Identify what
changes from the baseline. Link the candidate CALM snapshot or the relevant
current snapshot for a no-change option.]

### Candidate CALM state by level

| Affected level | Candidate CALM model or diff | What changes from current | Proposal or spec section driving the change |
| --- | --- | --- | --- |
| [Platform, service and deployment, or implementation] | [Candidate model or diff](https://example.invalid/replace-me) | [Added, removed, or changed elements and relationships] | [Source](https://example.invalid/replace-me) |

Use only affected levels. At implementation level, model important components
and link exact table definitions, contracts, classes, or methods to their owning
sources.

### System or container view

[Show the boundaries, runtime responsibilities, and dependencies that matter to
this option. Use the same scope as the baseline and other options where
practical. Replace the example or link a diagram generated from the candidate
CALM model.]

```mermaid
flowchart LR
    A["Actor or upstream system"] -->|Request or event| B["Proposed system or component"]
    B -->|Dependency interaction| C["Store or downstream system"]
```

### Sequence or interaction view

[Show a critical request, event, or recovery path. Include an alternate or
failure path when it changes the tradeoff. Replace the example or link the
equivalent CALM flow view.]

```mermaid
sequenceDiagram
    participant A as Caller
    participant B as Proposed service
    participant C as Dependency
    A->>B: Request or event
    B->>C: Dependency call
    alt Dependency succeeds
        C-->>B: Result
        B-->>A: Success
    else Dependency unavailable
        B-->>A: Defined failure or fallback
    end
```

### Requirement fit

| PRD requirement or constraint | Fit | How the option meets it or where it falls short | Evidence or check |
| --- | --- | --- | --- |
| [Requirement](https://example.invalid/replace-me) | [Meets, partial, unmet, or unknown] | [Design or limitation] | [Evidence, assumption, or planned check] |

### Components, contracts, and data

| Affected element | Change in responsibility, interface, or data ownership | Consumer or compatibility impact | Source or contract |
| --- | --- | --- | --- |
| [Component, API, event, or store] | [What this option changes] | [Affected consumer, guarantee, or migration] | [CALM element, OpenAPI, schema, or other source](https://example.invalid/replace-me) |

For a critical flow, identify the protocol, data classification, trust boundary,
and delivery semantics where they affect the choice.

### P.R.O.M.S. impact

| Concern | Target or constraint | Expected effect of this option | Evidence or planned check |
| --- | --- | --- | --- |
| Performance | [PRD NFR](https://example.invalid/replace-me) | [Latency, throughput, or capacity tradeoff] | [Check] |
| Reliability — availability | [PRD NFR](https://example.invalid/replace-me) | [Reachability or failure isolation] | [Check] |
| Reliability — resiliency | [PRD NFR](https://example.invalid/replace-me) | [Degraded behavior, continuity, or recovery] | [Check] |
| Observability | [PRD NFR](https://example.invalid/replace-me) | [What operators can detect and diagnose] | [Check] |
| Maintainability | [PRD NFR](https://example.invalid/replace-me) | [Change effort, ownership, or operational cost] | [Check] |
| Security | [PRD NFR](https://example.invalid/replace-me) | [Trust boundaries, access, or data protection] | [Check] |

### Failure and recovery

| Failure scenario | User and system impact | Detection | Fallback, recovery, or stop condition |
| --- | --- | --- | --- |
| [Boundary or dependency failure] | [What happens to users, state, or in-flight work] | [Signal or evidence] | [Degraded behavior, reconciliation, rollback, or escalation] |

### Transition and rollback

| Stage | CALM snapshot | What changes in this stage | Entry or exit evidence | Rollback or stop boundary |
| --- | --- | --- | --- | --- |
| [Intermediate state, if needed] | [Candidate snapshot](https://example.invalid/replace-me) | [Temporary operating state] | [Required evidence] | [When and how to stop or reverse at a high level] |
| [Target state] | [Candidate snapshot](https://example.invalid/replace-me) | [Resulting architecture] | [What would establish that it took effect] | [Point of no return or remaining fallback] |

Show meaningful states the system could operate in. Keep detailed migration
commands and acceptance procedures in the implementation spec or runbook.

### Risks and unresolved assumptions

| Risk or assumption | Consequence if wrong | How to resolve or mitigate | Owner |
| --- | --- | --- | --- |
| [Unknown or risk] | [Affected claim, requirement, or decision] | [Evidence, experiment, or mitigation] | [Person or team] |

## Option 2

[Copy the complete Option 1 block for this and each additional option. Update
the option heading and the comparison table.]

## Option 3

[Repeat the Option 1 block only when this alternative is viable.]

## Scratch implementation evidence (optional)

[What uncertainty could change the recommendation? Name the setup, versions,
common workload, failure cases and decision criterion. Use isolated, ignored
scratch space or an external temporary directory.]

| Option and run | Observed result | Advantage | Drawback or limit | Effect on shortlist |
| --- | --- | --- | --- | --- |
| [Number and run ID] | [Measure, identities or behavior] | [Supported benefit] | [Failure or confounder] | [Keep, reject or investigate and why] |

[Update as trials run. Separate pending checks from measurements. What could a
passing result hide? What still requires judgment? Carry decisive results into
the decision record.]

## Recommendation rationale

[Which option do you recommend, why, and under what conditions? Name the
strongest reason to choose a different option and any hard constraint that rules
out a candidate.]

## Open questions and review

| Question or concern | What it affects | How to resolve | Owner | Needed by |
| --- | --- | --- | --- | --- |
| [Open question] | [Choice, claim, or requirement] | [Evidence, review, or decision] | [Owner] | [Milestone] |

## Related artifacts

### Decision records

- [Decision record](https://example.invalid/replace-me) — [Link once the choice
  is recorded]

### Implementation specs

- [Implementation spec](https://example.invalid/replace-me) — [Link when
  detailed build behavior is needed]

### Runbooks and verification

- [Transition or recovery runbook](https://example.invalid/replace-me) —
  [Operator procedure]
- [Verification evidence](https://example.invalid/replace-me) — [What was
  observed and its limits]
