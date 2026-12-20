# Requirements and acceptance criteria

## Define the outcome

- Identify the affected user, the task, and the current limitation.
  Explain the impact using supplied evidence. Mark untested assumptions.
- Define what the change covers and what remains outside scope. State
  dependencies and constraints where they affect an outcome.
- Separate the required outcome from a proposed implementation. Keep
  implementation details when they are actual constraints, such as a
  compatibility requirement.
- Give independently testable requirements separate statements. Preserve
  project identifiers so reviewers can trace requirements to acceptance
  checks. Do not invent priorities, dates, or stakeholder commitments.

## Make each criterion testable

Specify the initial state, triggering event, and externally observable
result. Include applicable denial, retry, failure, and boundary cases.
Describe any state that must remain unchanged after a failure.

For quantitative targets, identify the quantity, unit, population,
aggregation, threshold, and observation window when relevant. State
where measurement begins and ends. Distinguish a baseline from a target
and a target from a verified result.

### Example of a missing measurement definition

Suppose the notes say “Search should be faster. Proposed p95 below 200 ms.”
A faithful revision would read as follows.

> The proposed target for 95th-percentile search latency is below 200 ms.
> The measurement window and request population remain open. The notes
> provide no baseline for estimating the improvement.

A value of exactly 200 ms misses this target. Do not change “below” to
“at most.” Ask whether latency includes time waiting for a connection
if that distinction affects acceptance.

### Example of a boundary condition

Suppose a product limits each workspace to five active exports and rejects
additional requests without creating an export.

| Initial state | Action | Expected result |
| --- | --- | --- |
| Four active exports | Request another | Five exports are active. |
| Five active exports | Request another | Request rejected. No new export. |

The example does not specify an error code or a concurrency mechanism.
If simultaneous requests matter, identify the missing behavior for review.

## Check the document

Can two readers use the stated criteria to reach the same conclusion?
Identify any result that still depends on a subjective word such as
“fast,” “intuitive,” or “adequate.” Request the missing criterion instead
of inventing a threshold.
