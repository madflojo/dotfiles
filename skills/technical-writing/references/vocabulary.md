# Vocabulary and revision examples

Use these examples to resolve wording problems. They illustrate possible
systems. Check the actual behavior before adopting any example.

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

| Original wording | Possible revision | Boundary |
| --- | --- | --- |
| Initiate transmission | Send the request | Use when the action is sending. |
| Utilize the cache | Use the cache | The longer verb adds no detail. |
| Persist the record | Save the record to disk | If disk storage is known. |
| The request succeeded | The queue accepted the job | Completion is unknown. |

“Save” alone may hide a durability guarantee. If the contract requires
the record to survive a restart, state that guarantee explicitly. Do not
infer a particular storage device from the word “persist.”

## Explain behavior before adding terminology

Instead of “Pool saturation increases acquisition latency,” describe what
happens in the specific pool.

> When all connections are busy, the next request waits for a connection.
> This waiting time contributes to the total time the caller observes.

If the pool rejects requests immediately, the example is wrong. Use
“The pool rejects new requests while all connections are busy.” A plain
sentence still needs to match the actual failure mode.

## Use consistent names without merging concepts

- Repeat the noun when a pronoun could point to more than one component.
  “The worker tells the scheduler when the worker finishes” identifies
  which component completes the work.
- Use a stable term for each object. A message may describe a job,
  and a worker may make several attempts to complete that job. Counting
  messages, jobs, and attempts can produce three different totals.
- Preserve the spelling and case of official names and literal identifiers.
  Define a local abbreviation once if it saves repeated long phrases.
  Do not shorten two names to the same abbreviation.
- Unpack a chain of modifiers by naming its relationships. “Service account
  key rotation policy” becomes “the policy for rotating service account
  keys.” If the phrase is an official title, keep the title and explain it.

## Remove ambiguity without stripping meaning

- Prefer a verb when a noun hides responsibility. Replace “Execution of
  the migration occurs at startup” with “The service runs the migration
  at startup” only if the service owns that step.
- Check the scope of negatives. “The client does not retry every error”
  permits some retries. “The client never retries” rules them all out.
- Separate time from cause. “After the rollout, latency increased” records
  sequence. “The rollout increased latency” requires causal evidence.
- Keep units attached to values. Distinguish a change from 2% to 3%
  from an increase of 1%. The first change is one percentage point.
- Remove unnecessary qualifiers such as “very” and “really.” Preserve
  “typically,” “up to,” and “under load” when they limit the claim.
- Replace idioms with the actual event. “The worker gives up” could mean
  it retries later, discards the job, or reports a permanent failure.
  Identify the documented outcome or flag the gap.
