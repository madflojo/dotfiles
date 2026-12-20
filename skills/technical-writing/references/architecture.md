# Architecture blueprints and system designs

## Contents

- [Establish the system boundary](#establish-the-system-boundary)
- [Trace the work](#trace-the-work)
- [Example of an asynchronous export](#example-of-an-asynchronous-export)
- [Connect diagrams to the explanation](#connect-diagrams-to-the-explanation)

## Establish the system boundary

### Describe scope and status

Name the capability, external dependencies, and unchanged components. Separate
deployed behavior from proposed changes.

- **Incorrect.** The export service uses a queue.
- **Correct.** Today the API calls the worker directly. The proposal
  introduces a queue between them. File storage stays unchanged.
- **Why.** Readers can identify the proposed change and its boundaries.

### Identify state ownership

State what each component reads, writes, and owns. Distinguish authoritative
records from caches, replicas, and derived views.

- **Incorrect.** Both services manage accounts.
- **Correct.** The account service writes the account record. The search
  service reads a derived index.
- **Why.** The reader knows which record to update and which view may lag.

## Trace the work

### Name each handoff

Start with the initiating event. Identify sender, receiver, and data.
Distinguish an open connection from a request.

- **Incorrect.** The browser connects to the API to create the export.
- **Correct.** The browser sends an export request over an existing
  connection. The API returns a job identifier.
- **Why.** The operation and its transport have separate roles.

### Show order and overlap

Use numbered steps for required order. Describe concurrent branches and any
point where they must join.

- **Incorrect.** First fetch the profile. Then fetch permissions.
- **Correct.** The gateway fetches the profile and permissions concurrently.
  It waits for both before replying.
- **Why.** Sequential instructions would misrepresent the latency and
  dependency.

### Explain acknowledgments

Identify the durability point and what the response confirms.

- **Incorrect.** The export is complete when the client receives a job ID.
- **Correct.** The API saves the job before returning its ID. The worker
  generates the file later.
- **Why.** The response confirms job creation. File generation remains
  pending.

### Describe partial failure

Trace detection, surviving state, ownership of retries or reconciliation, and
what callers can observe.

- **Incorrect.** The system automatically recovers.
- **Correct.** If the worker stops after writing the file, the job can still
  appear pending. Recovery must check for that file before repeating the
  export.
- **Why.** This states the recovery requirement without promising an
  implementation.
- **Exception.** Label an unknown recovery owner, trigger, or guarantee as
  unresolved.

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

### Define visual relationships

Give each diagram a question. Match component names to the text. Label
direction, data, and alternate paths.

- **Incorrect.** Follow the red arrow for failures.
- **Correct.** If storage rejects a write, the worker sends the job ID to the
  retry queue.
- **Why.** The text identifies the condition, sender, payload, and destination
  without relying on color.

### Qualify design benefits

Connect benefits to a mechanism, operating condition, cost, and evidence.

- **Incorrect.** Caching makes all reads faster.
- **Correct.** A cache hit avoids a database read. A miss still requires a
  lookup, and cached values can become stale.
- **Why.** The mechanism explains which requests benefit and the consistency
  cost.
- **Exception.** Report measured speedups only with evidence for the relevant
  workload.
