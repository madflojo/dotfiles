---
id: DEC-001
title: "[Decision in a short sentence]"
type: "[product | architecture | engineering | other]"
status: proposed
decision_owner: "[Person or role authorized to decide]"
decision_date:
---

# DEC-001 — [Decision title]

Keep `status: proposed` while the owner is considering the choice. Record
the decision date and outcome when the authorized person decides. Approval
of one option or interface applies only to the recorded scope.

## Context

[Explain why the choice is needed and what it affects. Link the relevant PRD
requirements, constraints, and architecture proposal if one exists.]

## Options considered

| Option | Key benefit | Key tradeoff or constraint | Disposition |
| --- | --- | --- | --- |
| [Option 1 or link to proposal section] | [Why it was viable] | [Main downside or condition] | [Selected, rejected, deferred, or still under review] |
| [Option 2 or link to proposal section] | [Why it was viable] | [Main downside or condition] | [Selected, rejected, deferred, or still under review] |

Include keeping the current approach when it was a viable option. If options can
be combined, explain which parts work together. When a proposal already compares
the options in detail, summarize the tradeoffs here and link to it.

## Prototype evidence

Include this optional section when a small experiment can help resolve material
uncertainty. Use an ignored, isolated scratch area or an external temporary
directory. Link the proposal comparison and preserve the decisive evidence here.

- **Question and method** — [What could change the decision? Record setup,
  versions, and the equivalent workload across viable options, with realistic
  inputs and relevant concurrency and failure cases.]
- **Measured results and limits** — [Record what happened for each option, the
  conditions tested, and the remaining gaps. Identify hidden failures,
  confounders and what still depends on judgment. Link supporting data where
  useful.]
- **Effect on the decision** — [Explain how the findings changed or confirmed
  the choice or shortlist, or what remains unresolved.]

## Decision

[State the selected option or combination, where it applies, and any conditions
or exceptions. Explain which tradeoff determined the choice. If there is a
fallback, name the condition that activates it. If no choice has been made,
record what evidence or input is still needed.]

## Consequences

| Consequence | Affected scope or artifact | Follow-up | Owner |
| --- | --- | --- | --- |
| [Benefit, cost, risk, or obligation] | [Team, system, contract, or requirement] | [Action or verification needed] | [Owner] |

## Affected architecture state

Keep this section when the decision changes a CALM model. Link the exact
reviewed candidate revision approved by the decision. Evidence that the state is
in effect determines when CALM can mark it current.

For a handbook, set `status: accepted` only after approval. Link each approved
snapshot in the body. In the front matter, map each checkout-relative snapshot
path to its reviewed SHA-256 digest under `approved-snapshots`. For one
snapshot, you can use `approved-snapshot-sha256` instead.

| Level | Current CALM state | Approved target or transition | Evidence needed before marking current |
| --- | --- | --- | --- |
| [Platform, service and deployment, or implementation] | [Current model](https://example.invalid/replace-me) | [Reviewed snapshot](https://example.invalid/replace-me) | [Observation and applicable environment] |

## Disposition

- **Outcome** — [Accepted, rejected, deferred, or further evidence requested]
- **Recorded by** — [Decision owner or authorized delegate]
- **Evidence** — [Approval record, meeting outcome, or reviewed revision]
- **Revisit when** — [Trigger, assumption invalidation, or review date]
- **Supersedes** — [Prior decision records, if applicable]

On acceptance, check affected PRDs, proposals, questions, specs, CALM and
handbook inputs. Link resolved questions to the decision. Preserve prior
approvals and list pending evidence or conflicting sources with owners under
Consequences.

## Related artifacts

Group links by type and omit empty groups.

### Requirements and proposals

- [PRD requirement](https://example.invalid/replace-me) — [Requirement that
  prompted the decision]
- [Architecture proposal](https://example.invalid/replace-me) — [Options and
  tradeoffs reviewed]

### Implementation and verification

- [Implementation spec](https://example.invalid/replace-me) — [Behavior or
  rollout this decision drives]
- [Verification evidence](https://example.invalid/replace-me) — [Result and
  limits, when available]
