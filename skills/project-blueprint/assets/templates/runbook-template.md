---
id: RB-001
title: "[Operator task]"
status: draft
owner: "[Owning team]"
---

# RB-001 — [Operator task]

Name the runbook for the operation it supports, such as
`restore-reservation-database.md` or `reconcile-missing-payment-event.md`.

## When to use this runbook

- **Trigger** — [Alert, symptom, planned event, or request]
- **Scope** — [Affected service, environment, and deployment profile]
- **Expected impact** — [What users or downstream systems may experience]
- **Use a different procedure when** — [Condition and link to the right runbook]

## Before acting

- [ ] Confirm the affected environment and resource identity.
- [ ] Confirm the operator has the required access and authority.
- [ ] Check for conflicting changes, incidents, or operations in progress.
- [ ] Verify any required backup, recovery point, or fallback is available.
- [ ] Confirm responders can reach the procedure and escalation contacts during
  the failure. Use the approved fallback if normal access is down.

[Remove prerequisites that do not apply. Link dashboards, access instructions,
or recovery artifacts from the checks that rely on them.]

## Diagnose

| Check | Expected signal | What to do with the result |
| --- | --- | --- |
| [Dashboard, query, log, or health check] | [Signal and relevant time window] | [Continue, choose another path, or escalate] |

[Add a decision tree when symptoms lead to several procedures. Link the relevant
CALM service interface or flow to show where the check sits in the architecture.
For an endpoint check, link the exact operation in OpenAPI, Protobuf, or the
owning route reference. Explain what its response establishes in this
procedure.]

## Procedure

Use short steps for simple actions. Copy the expanded block when an operator
needs exact inputs, several actions, or different instructions depending on the
result. For steps that change state, always say how to detect prior completion,
when retry is safe, and where to resume after interruption.

### 1. [Observe, contain, or recover]

- **Action** — [Instruction or link to the exact operation]
- **Expected result** — [Observable outcome and how long to wait]
- **If it differs** — [Safe next step or stop condition]

### 2. [Expanded action title]

#### Before this step

- [What can change, when to stop, and which actions require approval]
- [For a repeat attempt, how to check whether the previous action took effect]

- [Where to run it, which role to use, and what access is required]
- [Service interface or flow, and link to the specific endpoint contract or
  console reference, if applicable]

#### Instructions

1. [Select the affected environment and confirm the service or resource
   identity.]
2. [Run the exact command or follow the console steps. Include a fenced code
   block when useful, and describe which input values to substitute.]
3. [Inspect the relevant output fields and record the result.]

#### Expected result

[Explain what success looks like, which output matters, and how long to wait.]

#### If the result differs

| Observation | Meaning in this procedure | Next action |
| --- | --- | --- |
| [Response, error, or timeout] | [What this check establishes] | [Continue at a named step, stop, or escalate] |

#### For steps that change state

[Describe when a retry is safe and where to resume. A timeout can leave the
outcome unknown. Name the authoritative check and who to contact if the
operator cannot establish what happened.]

## Stop, roll back, or escalate

| Condition | Action | Who to contact |
| --- | --- | --- |
| [Unexpected result, time limit, or unsafe state] | [Stop, contain, roll back, or switch procedures] | [On-call role or escalation source] |

[State the rollback boundary and link the rollback procedure if it is separate.
Name any action that requires additional authority.]

## Verify recovery and resume

| Check | Pass condition | Evidence to retain |
| --- | --- | --- |
| [Representative user operation] | [Expected result within a stated window] | [Query, request, or test result] |
| [State, backlog, or reconciliation check] | [No unexplained loss, duplicates, or pending work beyond the agreed limit] | [Counts, job result, or comparison] |

[Name who can resume normal operation and when to remove temporary mitigations.
If the procedure changed architecture state, record what was observed, where,
and when, and link the relevant CALM state.]

## Validation history

| Date | Environment or profile | Exercise and result | Evidence or limitation |
| --- | --- | --- | --- |
| [Date or not yet exercised] | [Scope] | [Rehearsal, real use, or pending] | [Evidence link or gap] |

## Related artifacts

- [CALM service, interface, or flow](https://example.invalid/replace-me) —
  [Boundary this procedure operates on]
- [Interface contract](https://example.invalid/replace-me) — [Exact operation
  the procedure uses]
- [Implementation spec](https://example.invalid/replace-me) — [Expected behavior
  and recovery guarantees]
- [Dashboard or alert](https://example.invalid/replace-me) — [Signal used to
  trigger or verify the procedure]
- [Related runbook](https://example.invalid/replace-me) — [Fallback, rollback,
  or adjacent procedure]
