# Decisions and discussion

Use the project's template and lifecycle. The following questions guide
the content within that structure. All examples are hypothetical.

## Architecture decision records

1. Name the choice in the title. Start with the recorded status and scope.
   If no decision exists, describe the proposal and leave approval open.
2. Explain the constraint that makes a choice necessary. Include enough
   context to understand the tradeoff without reading the entire project
   history.
3. Compare viable options against the same criteria. State why each
   alternative does or does not meet a requirement. Mark unknown costs.
   Avoid unsupported scores or invented alternatives.
4. Record the choice and the decisive evidence. Explain the downside
   accepted with the choice and who bears it when known.
5. Describe how to verify the outcome and what would justify revisiting
   the choice. Preserve original dates, status, and rationale when editing.
   Follow the project process for amendments and superseding decisions.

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

Lead with a question that a reviewer can answer. Separate fixed constraints
from assumptions the discussion may challenge. Explain the current behavior
before describing alternatives. Include the cost of retaining it when known.

Use parallel language for alternatives. Give each option the same space
for relevant evidence, limitations, and unanswered questions. A supported
recommendation can appear as a proposal. Preserve unresolved objections.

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
