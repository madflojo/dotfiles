---
id: PRD-001
title: "<Product or initiative name>"
status: draft
owner: "<Accountable person or team>"
---

# PRD-001 — &lt;Product or initiative name&gt;

## Summary

&lt;Who needs what, why it matters, and what this PRD covers.&gt;

## Enduring intent

&lt;For the founding PRD, describe the problem the product exists to solve, whom
it serves, and the lasting outcome it should produce. For a later PRD, link to
the existing intent and describe any proposed change to it.&gt;

## Initiative

&lt;Why now? Describe the opportunity or problem, who is affected, and what
would change for them if this initiative succeeds.&gt;

## Outcomes and success measures

| Outcome | Measure and source | Baseline | Target | When to assess |
| --- | --- | --- | --- | --- |
| &lt;Desired user or business outcome&gt; | [&lt;Metric, dashboard, report, or measurement method&gt;](https://example.invalid/replace-me) | &lt;Value and period, or unknown&gt; | &lt;Target and period&gt; | &lt;Date or milestone&gt; |

Use consistent units, the same population and comparable observation periods
for the baseline and target. For each missing measure, record the gap and add
an open question with an owner and a resolution method. A passing acceptance
test can confirm behavior before outcome data is available.

## Scope

### In scope

- &lt;Capability, audience, or boundary this PRD covers&gt;

### Out of scope

- &lt;Adjacent work this initiative excludes&gt;

### Constraints

- &lt;Binding constraint and its authoritative source&gt;

## Principles

- [&lt;Existing principle&gt;](https://example.invalid/replace-me) — &lt;Why it
  applies to this initiative&gt;

Use an entry below when this PRD introduces or proposes a change to a principle.
Keep the ID stable so the CALM decorator can link to it.

### P-001

- **Statement** — &lt;Principle&gt;
- **Strength** — &lt;Rule or guideline&gt;
- **Applies to** — &lt;Decisions or scope it governs&gt;
- **Rationale** — &lt;Why it matters&gt;
- **Review check** — &lt;For engineering principles, name the inspection or
  test, expected behavior and evidence link or planned check&gt;
- **Exceptions** — &lt;Exception process or link to the governing policy&gt;

## Functional requirements

### FR-001

- **Requirement** — &lt;Observable behavior the user or system needs&gt;
- **Acceptance criteria** — &lt;Conditions that establish the behavior&gt;
- **Applies to** — &lt;Journey, interface, or component, if known&gt;
- **Verification** — &lt;Planned check or link to observed evidence&gt;

## Non-functional requirements

Group requirements by performance, reliability, observability, maintainability
and security (P.R.O.M.S.). Under reliability, distinguish
availability from resiliency where both apply. Record why a concern is
inapplicable, or log an open question if it has yet to be assessed. Keep one
detailed entry per requirement. Use the NFR-001 fields for each entry. Remove
unused rows and their headings.

| P.R.O.M.S. concern | Requirement | Target and conditions | Verification |
| --- | --- | --- | --- |
| Performance | [NFR-001](#nfr-001) — &lt;Latency, throughput, or capacity&gt; | &lt;Threshold under a defined workload&gt; | &lt;Check or evidence link&gt; |
| Reliability — availability | [NFR-002](#nfr-002) — &lt;Service reachability or uptime&gt; | &lt;Target, measurement window, and scope&gt; | &lt;Check or evidence link&gt; |
| Reliability — resiliency | [NFR-003](#nfr-003) — &lt;Continuity or recovery&gt; | &lt;Recovery target under a defined failure&gt; | &lt;Check or evidence link&gt; |
| Observability | [NFR-004](#nfr-004) — &lt;What operators must detect or diagnose&gt; | &lt;Signal, coverage, or time to detect&gt; | &lt;Check or evidence link&gt; |
| Maintainability | [NFR-005](#nfr-005) — &lt;Change, support, or operational capability&gt; | &lt;Measurable expectation and conditions&gt; | &lt;Check or evidence link&gt; |
| Security | [NFR-006](#nfr-006) — &lt;Protection or control objective&gt; | &lt;Required behavior and applicable boundary&gt; | &lt;Check or evidence link&gt; |

### NFR-001

- **Requirement** — &lt;Measurable obligation and why it matters&gt;
- **Target** — &lt;Threshold and unit, or an explicit measurement gap&gt;
- **Conditions** — &lt;Environment, workload, measurement window, or failure
  scenario&gt;
- **Acceptance criteria** — &lt;What must be observed to pass&gt;
- **Verification** — &lt;Method, evidence owner, and link to the planned check
  or result&gt;

### NFR-002

Specify the availability target, service boundary and measurement window.

### NFR-003

Describe the failure, recovery time and acceptable data loss.

### NFR-004

Identify the signal and how quickly operators must detect the condition.

### NFR-005

Define the change a maintainer must complete and how to measure it.

### NFR-006

Identify the protected resource, control and observable denial behavior.

## Assumptions

- &lt;What we are assuming, why it is reasonable, and what evidence would
  confirm or invalidate it. Link to an open question if it needs resolution.&gt;

## Open questions

| Question | Why it matters or what it blocks | How to resolve | Owner | Needed by | Status or resolution |
| --- | --- | --- | --- | --- | --- |
| &lt;What is unknown?&gt; | &lt;Affected requirement, decision, or milestone&gt; | &lt;Inspect a source, analyze data, run a check, or request a decision&gt; | &lt;Person or team&gt; | &lt;Date or milestone&gt; | Open |

Record the answer in the section that owns it or in a decision record. Link to
that answer here. Escalate unresolved questions that block a milestone to the
accountable owner.

## Related artifacts

Group by artifact type and add one bullet per artifact. Omit empty groups. Link
directly from a requirement when an artifact supports that requirement.

### CALM architecture

- [&lt;Model or timeline&gt;](https://example.invalid/replace-me) — &lt;What
  this model or timeline shows&gt;

### Architecture proposals

- [&lt;Proposal title&gt;](https://example.invalid/replace-me) — &lt;Options
  under review&gt;

### Decision records

- [&lt;Decision ID and title&gt;](https://example.invalid/replace-me) —
  &lt;Choice or disposition&gt;

### Implementation specs

- [&lt;Implementation spec&gt;](https://example.invalid/replace-me) — &lt;Build
  details and acceptance checks&gt;

### Interface contracts

- [&lt;Interface contract&gt;](https://example.invalid/replace-me) —
  &lt;Consumer-facing behavior or data format&gt;

### Runbooks

- [&lt;Runbook&gt;](https://example.invalid/replace-me) — &lt;Procedure and
  recovery checks&gt;

### Verification evidence

- [&lt;Verification record&gt;](https://example.invalid/replace-me) —
  &lt;Observed result and limitations&gt;
