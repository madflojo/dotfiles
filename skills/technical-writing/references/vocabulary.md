# Vocabulary and revision examples

## Contents

- [Decide whether to simplify a term](#decide-whether-to-simplify-a-term)
- [Choose concrete words](#choose-concrete-words)
- [Resolve technical names](#resolve-technical-names)
- [Check meaning after editing](#check-meaning-after-editing)

## Decide whether to simplify a term

1. Identify the concept, the reader, and the distinction the sentence
   must preserve. Check existing project names and interface labels.
2. Try a familiar verb such as “send,” “wait,” “store,” or “reject.”
   If the change loses a condition or guarantee, keep the technical term.
3. Explain an unfamiliar mechanism by naming the actor, action, and result.
   If a precise term helps readers find an API or setting, include it.
4. Read the sentence again with a failure case in mind. Could a reader
   infer a stronger guarantee, a different actor, or a different order?
   If so, restore the missing distinction.

## Choose concrete words

### Cut empty phrases

Replace a wordy phrase with an action verb. Remove redundant pairs and empty
introductions.

- **Incorrect.** In order to perform an analysis of the logs, utilize the
  filter.
- **Correct.** Use the filter to analyze the logs.
- **Why.** The shorter wording preserves both action and purpose.

### Preserve guarantees

Keep the required outcome when simplifying a technical term.

- **Incorrect.** Save the job.
- **Correct.** Save the job so it survives a restart.
- **Why.** A requirement for durability needs a failure boundary.
- **Exception.** Do not specify disk storage unless the design requires it.

### Describe actual behavior

Identify which action follows the condition. Assume a pool that rejects excess
requests.

- **Incorrect.** The request waits until a connection becomes available.
- **Correct.** The pool rejects new requests while all connections are busy.
- **Why.** A plausible description of another pool would give incorrect retry
  guidance.

## Resolve technical names

### Repeat names consistently

Keep the same terms across prose, examples, diagrams, and tables. Assume a
single job changes state.

- **Incorrect.** The scheduler queues a job. A worker completes the ticket.
- **Correct.** The scheduler queues a job. A worker completes the job.
- **Why.** A second name suggests another object.
- **Exception.** Preserve distinctions between requests, messages, jobs, and
  attempts when they represent different objects.

### Unpack noun groups

Make the relationships between modifiers explicit.

- **Incorrect.** Review the client request retry interval setting.
- **Correct.** Review the interval between client retries.
- **Why.** Readers can see what the interval measures.
- **Exception.** Keep official names in full on first use. Define a unique
  short form if the name recurs.

### Avoid regional expressions

Replace slang, idioms, and culturally specific metaphors with the actual
event.

- **Incorrect.** The worker throws in the towel.
- **Correct.** After the last attempt, the worker marks the job as failed.
- **Why.** The revision identifies the final state.
- **Exception.** If the state is unknown, report the gap instead of guessing.

## Check meaning after editing

### Preserve negation

Check the difference between “none” and “some.” Assume only transient errors
permit retries.

- **Incorrect.** The client never retries.
- **Correct.** The client retries only transient errors.
- **Why.** Moving a negative can remove an entire recovery path.

### Distinguish sequence from cause

Use time words when the evidence establishes only order.

- **Incorrect.** The rollout increased latency.
- **Correct.** Latency increased after the rollout.
- **Why.** Timing alone cannot rule out other causes.

### Distinguish relative and absolute change

State the starting value and label the unit of change.

- **Incorrect.** The error rate rose by 1%, from 2% to 3%.
- **Correct.** The error rate rose by one percentage point, from 2% to 3%.
- **Why.** The relative increase is 50%.

### Retain meaningful qualifiers

Remove “very” and “really” when they add no information. Keep limits on scope,
frequency, and quantity.

- **Incorrect.** The client makes three retries.
- **Correct.** Under load, the client makes up to three retries.
- **Why.** A conditional maximum does not guarantee a fixed count.
