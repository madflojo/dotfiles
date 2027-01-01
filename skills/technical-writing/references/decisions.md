# Decisions and discussion

## Contents

- [Architecture decision records](#architecture-decision-records)
- [Requests for discussion](#requests-for-discussion)

Use the project template and lifecycle. Preserve recorded dates, approvals,
and rationale.

## Architecture decision records

### Name the choice and status

Put the scope and actual decision status in the opening. Assume the team has
approval to investigate only.

- **Incorrect.** Adopt a shared database for all services.
- **Correct.** Proposed ADR — Evaluate a shared database for the two reporting
  services.
- **Why.** The title bounds both the proposal and its authority.

### Show the deciding constraint

Explain why the choice matters and compare viable options against the same
requirement.

- **Incorrect.** We chose a queue because it is better.
- **Correct.** The API must accept jobs while workers are offline. A durable
  queue can retain jobs during outages. Direct dispatch requires a worker to
  be available.
- **Why.** The reader can reconstruct the decision without a score or an
  invented ranking.

### Record consequences

Identify the downside, who bears it when known, and how to verify the outcome.

- **Incorrect.** The queue solves outages.
- **Correct.** The queue absorbs a worker outage until capacity runs out.
  Operations must monitor queue depth and verify that workers drain the
  backlog after recovery.
- **Why.** The decision has a limit and a way to check it.

### Preserve history

Record what would trigger reconsideration. Follow the project process to amend
or supersede an accepted decision.

- **Incorrect.** Rewrite the accepted ADR to describe the new storage proposal
  as current.
- **Correct.** Keep the accepted storage decision. Link the proposed
  replacement and explain the new retention constraint.
- **Why.** Reviewers can distinguish the original rationale from the proposed
  change.

### Example of a proposed decision

> **Proposed decision.** Store the order and its pending event in the same
> database transaction. A committed order must retain a record of the event
> even if the process stops before publication.
>
> Publishing only after commit leaves a gap between commit and publication.
> A separate relay can publish pending events after a restart. The relay
> can publish an event twice if it stops before recording success.
> Consumers therefore need a way to recognize repeated events.

The proposal identifies the failure it addresses and the failure that
remains. It makes no claim of exactly-once delivery.

## Requests for discussion

### Ask an answerable question

Separate fixed constraints from assumptions. State the current behavior and
invite evidence that could change the choice.

- **Incorrect.** How should exports work?
- **Correct.** The gateway closes requests after 30 seconds. Should exports
  that exceed this deadline run in the background?
- **Why.** The question identifies the decision and the constraint.

### Split independent decisions

If the team accepted a structured log format and is still comparing
storage vendors, record the format as accepted with its evidence.
Keep vendor choice in a separate open decision. Cite the source for why
the format decision stands regardless of the vendor. That independence
establishes the scope of the decision. Compatibility is a separate
claim and needs evidence for each option. Leave it unverified until
that evidence exists. Record each decision's status and owner.

### Compare alternatives fairly

Use parallel criteria. Include the cost of keeping the current design,
unresolved objections, and missing evidence.

- **Incorrect.** Background exports are the obvious winner.
- **Correct.** Direct downloads require a timely response. Background exports
  require clients to retrieve results later. Can existing clients do that?
- **Why.** The open compatibility question could change the recommendation.
- **Exception.** A supported preference may appear as a proposal. Preserve
  dissent and unresolved costs.

### Example of an open question

> Should the export API return a file directly or return a job identifier?
> The gateway closes requests after 30 seconds.
>
> | Option | Effect of the deadline | Client work |
> | --- | --- | --- |
> | Direct response | File must arrive in time. | Read the response. |
> | Background job | Return the job ID in time. | Poll and fetch the file. |
>
> What proportion of exports exceed 30 seconds? Can existing clients
> retrieve a result after the original request ends?

Check that the RFD identifies what evidence could change the choice.
Do not present the discussion as an accepted decision.
