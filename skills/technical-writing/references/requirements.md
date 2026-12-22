# Requirements and acceptance criteria

## Contents

- [Define the outcome](#define-the-outcome)
- [Make each criterion testable](#make-each-criterion-testable)
- [Check the document](#check-the-document)

## Define the outcome

### Identify the user and problem

State the affected user, task, and observed limitation. Label untested
assumptions.

- **Incorrect.** Everyone needs better reports.
- **Correct.** Finance analysts cannot reconcile invoices when the export
  omits the invoice ID.
- **Why.** The reader can identify the blocked task.

### Bound the change

State included and excluded cases. Place dependencies near the affected
outcome.

- **Incorrect.** Update all exports.
- **Correct.** Include invoice IDs in CSV exports. PDF exports remain
  unchanged.
- **Why.** The boundary tells reviewers which outputs to verify.

### Separate requirements from solutions

Preserve project identifiers and state the outcome independently of optional
implementation choices.

- **Incorrect.** R7 requires Redis.
- **Correct.** R7 requires session data to survive an application restart.
  Redis is one proposed option.
- **Why.** Teams can evaluate other ways to meet the requirement.
- **Exception.** Keep a mandated technology or compatibility constraint when
  the source requires it.

## Make each criterion testable

### Describe observable results

Give each independently testable behavior its own statement. Specify the
initial state, event, and result.

- **Incorrect.** Handle unauthorized requests correctly.
- **Correct.** When a viewer requests deletion, the service denies the request
  and leaves the file unchanged.
- **Why.** The example defines both the response and the protected state.
- **Exception.** Do not infer status codes, retry behavior, or priorities from
  the requirement.

### Define the measurement

For a quantified target, specify population, unit, aggregation, window, and
timing boundaries when known.

- **Incorrect.** The service must be fast.
- **Correct.** Each hour, 95% or more of completed searches must take under
  200 ms from submission to the final response byte.
- **Why.** A reviewer can identify the requests, start and stop events, and
  pass condition.
- **Exception.** If the notes omit any of these details, flag the gap. Never
  invent a window, baseline, or target.

### Check the boundary

Keep proposed, required, and measured values separate. Test equality at strict
limits.

- **Incorrect.** Search meets the target at 200 ms.
- **Correct.** The proposed target is below 200 ms. Exactly 200 ms misses it.
- **Why.** The original implies both an inclusive threshold and verified
  performance.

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
