# Evidence, decisions, and review

## Contents

- [Establish what the source supports](#establish-what-the-source-supports)
- [Qualify claims](#qualify-claims)
- [Preserve meaning](#preserve-meaning)
- [Review the document](#review-the-document)
- [Final checks](#final-checks)

## Establish what the source supports

Read the relevant specification, decision, implementation, measurements,
or supplied notes. Check which version and environment they describe.
A design can describe intended behavior while the deployed system differs.
State that difference when it affects the reader.

| Claim | What to include |
| --- | --- |
| Observation | Event, conditions, and method of observation. |
| Assumption | What the argument depends on and how to check it. |
| Hypothesis | Possible cause and evidence that distinguishes alternatives. |
| Requirement | Actor, trigger, obligation, and observable outcome. |
| Proposal | Change, criteria, costs, and open questions. |
| Decision | Choice, scope, rationale, status, and approval history. |

Use present tense for established behavior and past tense for completed
events. Mark proposed behavior explicitly. Do not let “will” imply approval
or delivery when a change remains under discussion.

## Qualify claims

### Keep opinions separate from observations

Remove personal judgments without asserting an unverified cause. Use “because”
only for supported causes.

- **Incorrect.** I think the queue caused the delay.
- **Correct.** Queueing might explain the delay. Compare enqueue and start
  times to measure the wait.
- **Why.** The revision gives a way to test the hypothesis.

### Keep the scope of measurements

Cite the supporting record near the claim. Preserve relevant dates, versions,
sample sizes, environments, and limitations.

- **Incorrect.** The new version is always faster.
- **Correct.** In the staging test, version 2 had lower median latency across
  500 requests.
- **Why.** The evidence covers one test and one metric.
- **Exception.** Without measurements, identify the open question. Label
  illustrative numbers as hypothetical.

### Expose assumptions

State a dependency and how to verify it before relying on it.

- **Incorrect.** The migration fits in the maintenance window.
- **Correct.** The estimate assumes the copy finishes within one hour. Time a
  representative copy before scheduling the migration.
- **Why.** A reader can test the assumption.

### Distinguish intent from current behavior

Use present tense for current behavior, past tense for events, and explicit
status for proposed changes.

- **Incorrect.** The service will retry failed writes.
- **Correct.** The proposal adds retries for failed writes. The deployed
  version makes one attempt.
- **Why.** The reader can tell what happens today.
- **Exception.** Describe deployed behavior only when verified for the
  relevant version.

### Attribute preferences

Identify the stakeholder and whether the preference is binding.

- **Incorrect.** We must retain logs for a year.
- **Correct.** Support requested one year of retention. The retention period
  remains open.
- **Why.** A request carries different authority from an approved requirement.

### Justify recommendations

Connect the criterion, mechanism, and cost. If evidence cannot distinguish the
options, keep the question open.

- **Incorrect.** Replication is obviously better.
- **Correct.** A second copy preserves access after one disk fails if the
  copies use separate disks. It also requires more storage.
- **Why.** The tradeoff and failure boundary are explicit.

## Preserve meaning

Preserve the source's level of obligation. Follow any defined project terms.
Do not silently substitute one of these meanings for another.

| Expression | Meaning to preserve |
| --- | --- |
| must, must not | Obligation or prohibition |
| should | Recommendation that permits exceptions |
| may | Permission, or possibility when the context clearly says so |
| can | Capability |
| might | Uncertain outcome |

If “may” is ambiguous, write “is permitted to” or “might” once the meaning
is known. Do not infer permission from capability. Preserve strict and
inclusive bounds, negation, exceptions, and quantifiers such as “each”
and “at least one.”

### Preserve obligations and permissions

If the policy recommends retries, keep the recommendation distinct from a
requirement.

- **Incorrect.** Clients must retry transient failures.
- **Correct.** Clients should retry transient failures.
- **Why.** “Must” would prohibit exceptions the policy allows.

### Retain quantifiers and exceptions

Check each condition and how many items it covers. Assume one acknowledgment
suffices.

- **Incorrect.** Every replica must acknowledge the write.
- **Correct.** At least one replica must acknowledge the write.
- **Why.** The first rule would block completion when any replica is
  unavailable.

### Limit conclusions to observable facts

Report what the observer knows when a response is missing.

- **Incorrect.** The operation failed when the client timed out.
- **Correct.** The client stopped waiting. The server might still have
  completed the operation.
- **Why.** A local deadline does not establish the remote outcome.

## Review the document

### Give actionable findings

For each finding, identify the passage, its effect, and the smallest useful
fix.

- **Incorrect.** This section is confusing.
- **Correct.** “The request failed” asserts a remote outcome. Use “The client
  timed out” unless the server confirmed failure.
- **Why.** The author can verify the issue and correct it without rewriting
  the section.

### Test the example as printed

Start from the stated prerequisites and run the steps as the reader sees
them. Supply only documented setup for a fragment, and report what
the check actually exercised.

- **Incorrect.** A test changes into a subdirectory to make a quickstart
  command work, even though the quickstart begins at the project root.
- **Correct.** Run the printed command from the project root. If it needs
  a directory change, show that step and test the revised sequence.

## Final checks

1. Scan headings and the opening. Can readers identify the purpose, status,
   and relevant constraints before acting?
2. Trace each substantive conclusion to evidence. Compare the edited text
   with the source for changes to actors, quantities, units, time windows,
   order, concurrency, conditions, exceptions, and obligations.
3. Try the reader's task using only the document. Check a normal case and
   a failure or boundary case. Flag an unverified command or unsupported
   result. Never report a walkthrough as an executed test.
4. Check terminology, pronouns, full forms, sentence flow, headings, link
   labels, and literal text. Remove repetition without deleting qualifications.
5. For a review, identify the passage, the likely misunderstanding, and the
   smallest correction. Separate factual errors from optional style changes.
   For a draft, keep editorial notes outside the document. Retain material
   uncertainties that the reader needs to understand the subject.

If missing information changes the decision or makes a step unsafe, request
that information before presenting the affected part as complete. Continue
with the supported portions.
