# Architecture blueprints and system designs

## Establish the system boundary

Identify the capability, intended readers, and scope. Describe the current
system and the proposed change separately. State which components remain
unchanged. Name any external dependency whose behavior affects the design.

For each relevant component, explain its responsibility, inputs, outputs,
and the state it owns. Distinguish authoritative records from caches,
replicas, and derived views. Identify who can change each record.

## Trace the work

1. Start with the event or request that initiates the flow. Use the same
   component names throughout the prose, diagrams, and interface descriptions.
2. Name the sender, receiver, and data at each boundary. Distinguish a
   connection from a request and a queued message from completed work.
3. Mark which operations block, overlap, or run later. Use numbered steps
   for required order. Describe concurrent branches explicitly so the
   numbering does not imply a dependency.
4. Identify when state becomes durable and when the caller receives a
   response. Explain what each acknowledgment establishes.
5. Trace a relevant failure from detection through recovery. Name the
   component that retries or reconciles, the state available after failure,
   and what the caller can observe. Mark unknown outcomes explicitly.

## Example of an asynchronous export

Assume the API stores a job before replying and a worker creates the file
later. The following passage describes that design.

> The API saves the export request and returns a job identifier. The
> identifier confirms that the API recorded the request. The worker
> generates the file separately and marks the job complete after storage
> succeeds.
>
> If the worker stops after storing the file, the job can still appear
> unfinished. Recovery must account for an existing file before repeating
> the export.

Do not add a retry schedule, cleanup policy, or recovery guarantee without
support. Identify the missing recovery decision if the design requires it.

## Connect diagrams to the explanation

Give each diagram a question to answer. Label arrows with the action or
data they represent. Define direction, boundaries, and alternate paths.
Explain the important relationship in adjacent text or an accessible
description. Never require color alone to distinguish states.

Check the design against its stated constraints. For each claimed benefit,
explain the mechanism, cost, and relevant evidence. Identify operating
conditions and failure cases that limit the claim.
