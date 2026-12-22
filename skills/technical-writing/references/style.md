# Writing rules for technical documentation

## Contents

- [Organize for the reader](#organize-for-the-reader)
- [Use a professional tone](#use-a-professional-tone)
- [Build precise sentences](#build-precise-sentences)
- [Choose words](#choose-words)
- [Make structure accessible](#make-structure-accessible)

## Organize for the reader

### Lead with the task

State the answer, decision status, or task before its history. Keep limits
beside the claim.

- **Incorrect.** After several meetings, the team discussed changes to
  exports.
- **Correct.** The team proposes background exports for files over 1 GB.
- **Why.** Readers can see what is proposed and which files qualify.

### Introduce one concept at a time

Explain project terms and the normal case before exceptions. Repeat the key
term to connect the next idea.

- **Incorrect.** Expired leases permit reassignment.
- **Correct.** A lease gives one worker temporary control of a job. When the
  lease expires, another worker can claim the job.
- **Why.** The reader learns what expires before learning why expiration
  matters.

### Write headings for scanning

Use sentence case, preserve product names, and keep sibling headings parallel.
Use verbs for tasks and nouns for reference entries.

- **Incorrect.** Setting Things Up / How to Test It
- **Correct.** Configure the client / Test the client
- **Why.** The headings identify both tasks without extra context.
- **Exception.** Follow required project headings. Keep heading levels in
  order and link to sections in long documents.

### Keep paragraphs focused

Open with one topic. Explain its mechanism or consequence before changing
subjects.

- **Incorrect.** Retries increase traffic. Log files expire after seven days.
- **Correct.** Retries increase traffic because each attempt sends another
  request.

  Log files expire after seven days.

- **Why.** The paragraph break separates network behavior from log retention
  without dropping either fact.
- **Exception.** Use four to six lines as a rough check in fixed layouts. Let
  text reflow on screens.

## Use a professional tone

### Help without blame

Explain the condition and a supported next action. Omit greetings, jokes,
anecdotes, rhetorical questions, and sales language.

- **Incorrect.** You obviously forgot the region. Just fix it.
- **Correct.** The request requires a region. Select a region before
  submitting the request.
- **Why.** The reader learns how to proceed without a judgment about effort.

### Identify people by role

Use neutral terms. Avoid assumptions about gender, ability, location, or
background.

- **Incorrect.** Each developer must enter his key.
- **Correct.** Each developer must enter their key.
- **Why.** The requirement applies regardless of gender.

### Match perspective to purpose

Use third person for formal analysis and direct commands for instructions.

- **Incorrect.** We check the file, then we click Import.
- **Correct.** The service checks the file. After validation succeeds, select
  **Import**.
- **Why.** The wording separates the service action from the reader action.
- **Exception.** If the source does not identify the actor, flag that gap.

### Use full forms in original prose

Expand contractions in prose, headings, and captions. Keep possessives intact.

- **Incorrect.** The client’s log doesn’t include the response.
- **Correct.** The client’s log does not include the response.
- **Why.** The first apostrophe marks ownership. The second shortens a verb.
- **Exception.** Preserve quotations, errors, UI labels, identifiers,
  commands, and code exactly, including contractions.

## Build precise sentences

### Aim for 10–20 words

Split competing actions or nested clauses where the subject changes.

- **Incorrect.** When the upload finishes, the service checks the file and the
  client, which polls every second, displays the result once it becomes
  available.
- **Correct.** The service checks the file when the upload finishes. The
  client polls every second and displays the result when available.
- **Why.** Each sentence follows one component.
- **Exception.** Keep short commands short. Keep longer sentences when a split
  would obscure a condition.

### Prefer active verbs

Use subject, verb, object when responsibility matters.

- **Incorrect.** Validation of the token is performed by the gateway.
- **Correct.** The gateway validates the token.
- **Why.** The actor and action appear together.
- **Exception.** Use passive voice when the actor is unknown or the result
  matters more.

### Place conditions and limits carefully

Put necessary conditions first. Place “only” next to what it restricts. Assume
the rule restricts who can export logs.

- **Incorrect.** Administrators can export only logs.
- **Correct.** Only administrators can export logs.
- **Why.** The first sentence restricts the exported data instead of the
  actor.

### Name ambiguous subjects

Replace vague pronouns with the relevant noun. Assume the worker restarts.

- **Incorrect.** The proxy calls the worker before it restarts.
- **Correct.** The proxy calls the worker before the worker restarts.
- **Why.** Repeating the noun rules out a proxy restart.
- **Exception.** If the source is ambiguous, ask which component restarts.

### Keep logical connections

Retain articles and connecting words. Use “before” for order, “while” for
overlap, and “if” for conditions.

- **Incorrect.** The client sends a request and closes the connection.
- **Correct.** The client closes the connection after sending the request.
- **Why.** The revised sentence makes the documented order explicit.

## Choose words

### Prefer familiar and precise terms

Use one established name per concept. Explain specialized vocabulary through
behavior.

- **Incorrect.** Pool saturation introduces acquisition latency.
- **Correct.** When all connections are busy, new requests wait for a
  connection.
- **Why.** The revision identifies the wait and its cause.
- **Exception.** A pool that rejects requests needs a different explanation.

### Define unfamiliar abbreviations

Introduce the full term first. Shorten it only if readers will see it again.

- **Incorrect.** Check the DLQ for failed jobs.
- **Correct.** Check the dead-letter queue (DLQ) for failed jobs.
- **Why.** Readers can connect the abbreviation to the queue name.
- **Exception.** Keep terms such as HTTP when familiar to the audience.

## Make structure accessible

### Match format to relationships

Use numbered steps for order, bullets for alternatives, and tables for
comparisons. Keep items parallel.

- **Incorrect.** Options include retrying, a pause, or you can cancel.
- **Correct.** Retry the job, pause the job, or cancel the job.
- **Why.** Parallel verbs identify equivalent choices. List them separately
  when each requires a different condition.

### Label data and missing values

Name each row and column and include units. Assume the blank means a
measurement was skipped.

- **Incorrect.** Region / Time / —
- **Correct.** Region / Latency (ms) / Not measured
- **Why.** The heading identifies the quantity and the entry distinguishes
  missing data from zero.

### Use descriptive links

Name the destination and keep required actions in the text.

- **Incorrect.** For instructions, click here.
- **Correct.** Set the retry limit before deployment. See “Retry settings” for
  valid values.
- **Why.** Readers can identify the link and the prerequisite independently.

### Describe figures in text

Identify the components, status, and relationship without relying on color or
position.

- **Incorrect.** The red box on the left is down.
- **Correct.** The export worker is offline. New jobs remain in the queue.
- **Why.** The description conveys the effect even without the figure.
