---
id: IMPL-001
title: "[Implementation subject]"
status: draft
owner: "[Accountable person or team]"
---

# IMPL-001 — [Implementation subject]

## Scope and inputs

[What should be implemented? Where does this increment stop? Omit links that do
not apply.]

- [PRD requirements](https://example.invalid/replace-me) — [Acceptance criteria
  this work satisfies]
- [Architecture proposal](https://example.invalid/replace-me) — [Relevant design
  and tradeoffs, if applicable]
- [Decision record](https://example.invalid/replace-me) — [Accepted direction
  and conditions]
- [CALM snapshot or diff](https://example.invalid/replace-me) — [Affected
  architecture levels and elements]

## Implementation map

| Component or source location | Responsibility | What changes | Owning contract or schema |
| --- | --- | --- | --- |
| [Module, class, function, job, or store] | [What it owns] | [Add, update, or remove] | [Interface, migration, or source](https://example.invalid/replace-me) |

### Optional component diagram

[Show internal boundaries, state ownership, or dependencies when the table alone
leaves them unclear. Prefer linking or embedding the relevant CALM component
view when it already shows the design. Replace or remove this example.]

```mermaid
flowchart LR
    H["Request handler"] --> S["Application service"]
    S --> R["Repository"]
    R --> D["Database"]
```

## Behavior and invariants

[Walk through the main path in order. Identify inputs, outputs, state changes,
and transaction boundaries.]

- [Invariant that must hold across success, failure, or retries]

### Optional sequence diagram

[Show ordering, retries, transaction boundaries, or a consequential failure
path. Link an existing CALM flow when it shows enough detail. Replace or remove
this example.]

```mermaid
sequenceDiagram
    participant C as Caller
    participant S as Application service
    participant D as Database
    C->>S: Submit request
    S->>D: Write transaction
    alt Transaction commits
        D-->>S: Committed result
        S-->>C: Return result
    else Transaction rolls back
        D-->>S: Failure
        S-->>C: Return defined error
    end
```

[This example covers confirmed outcomes. If a response can be lost after
commit, show how the caller checks the outcome before retrying.]

## Service interfaces

Name the maintainer and revision of each shared contract. Give both sides
one successful exchange and one failure, including the caller’s next action.

List contracts consumed across a service or process boundary. Link the owning
definition and identify which operations, messages, or events change and the
effect on existing consumers. Omit unused entries.

- [OpenAPI specification](https://example.invalid/replace-me) — [Affected
  endpoints and compatibility impact]
- [Protobuf definitions](https://example.invalid/replace-me) — [Affected RPCs or
  messages and compatibility impact]
- [Event schemas](https://example.invalid/replace-me) — [Affected events and
  delivery guarantees]

## Package, class, and method interfaces

| Package and symbol | Signature or declaration | Behavior and caller contract | Change or source |
| --- | --- | --- | --- |
| [Package, class, type, or interface] | [Proposed declaration or link to existing code] | [Responsibility, lifecycle, and invariants] | [Add, change, or remove] |
| [Method or function] | [Parameters, return values, and error type] | [Preconditions, side effects, error behavior, and concurrency guarantees] | [Add, change, or remove] |

Use a code block when a declaration needs more room. For an existing interface,
link to the source and describe the change.

## Datastores

| Store and affected objects | Schema or migration | Invariants and access | Rollout and recovery |
| --- | --- | --- | --- |
| [Store, tables, indexes, collections, or keys] | [Owning schema or migration](https://example.invalid/replace-me) | [Constraints, transaction boundaries, and access patterns] | [Compatibility, backfill, cutover, and rollback or recovery] |

### Optional data diagram

[Show relationships, ownership, or a state transition when it helps explain the
change. Link the authoritative schema or migration for exact definitions.
Replace or remove this example.]

```mermaid
erDiagram
    RESERVATION ||--o{ RESERVATION_ITEM : contains
```

## Failure cases

| Trigger | Expected result | State and retry behavior | Signal or recovery |
| --- | --- | --- | --- |
| [Timeout, duplicate input, or partial failure] | [Caller-visible outcome] | [What persists and whether retry is safe] | [Metric, log, or runbook] |

## Verification

| Requirement or invariant | Scenario | Expected evidence |
| --- | --- | --- |
| [PRD requirement or invariant](https://example.invalid/replace-me) | [Normal, boundary, failure, or recovery case] | [Observable result and where to record it] |

## Rollout and recovery

[When applicable, describe sequencing, prerequisites, cutover checks, stop
conditions, and rollback. Link the operator runbook for the procedure. Name the
evidence and environment that would establish the modeled CALM state as observed
current.]

## Open questions

- [ ] **Q-001 — [Question]**
  - **Blocks** — [Behavior, compatibility decision, or implementation step]
  - **Owner and method** — [Who will answer it and how]
  - **Resolution** — [Link to the recorded answer when resolved]

Check an item once its answer is recorded in the owning spec section, decision
record, or evidence artifact. Retain the checked item and its resolution link.
