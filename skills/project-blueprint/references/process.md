# Lead an architecture discussion

Start where the evidence runs out. Use these steps to drive a conversation.
A clarification may need only one spec edit. A new system can take several
rounds. Respect requests for discussion, a draft or a read-only assessment.

## Discover the behavior

1. Inspect the project instructions, requirements, decisions, models, contracts,
   tests and relevant implementation. Identify the revision and environment
   behind each material claim. Flag contradictions and missing evidence.
2. Walk one real task from trigger to visible result. Who initiates it, who
   relies on it, what changes, and what must survive interruption? Walk one
   failure. State the observable result that would pass the check under each
   proposed rule. Find the smallest example where two plausible designs differ.
3. Separate the enduring need from the suggested mechanism. Start a new project
   with PRD 001 when drafting is in scope. In existing projects, preserve stable
   IDs and update affected sections. Record exclusions and the evidence that
   would show the problem was solved. Use the
   [artifact guide](authoring.md#artifact-selection) for templates.
4. Restate the working agreement in plain language. Identify what is confirmed,
   what you inferred and which unknown affects the next choice. Avoid turning
   missing details into an intake questionnaire.

“Build a notification service” leaves the outcome unclear. Suppose a dispatcher
must see which shipments still need attention. Walk a late shipment through
handoff to another shift. Does acknowledgment clear the alert for everyone or
only the dispatcher? This changes visibility and data ownership. Ask before
fixing the storage key. You can still describe the carrier input independently.

## Walk the affected boundaries

Use the [CALM levels](calm.md) to follow the same task at increasing detail.

1. **Platform.** Identify accountable systems, trust boundaries, authoritative
   facts and applicable rules. Reconcile the platform inventory. For shipments,
   the carrier knows delivery status and dispatch owns acknowledgment.
2. **Service and deployment.** Trace each call, event or job to its reader,
   writer and store. Update the service inventory and locate failure boundaries.
   A single application with an import job may suffice. Require a reason for
   independent deployment, such as a separate scaling or isolation need.
3. **Implementation.** Follow ownership into components. Link precise interfaces,
   data constraints and migrations from the model. Stop once a maintainer can
   find the authoritative contract and test the behavior.

Work back up when a lower-level constraint changes a promise. If carrier events
can arrive out of order, determine how to recognize a newer observation before
promising a current status. For a new workflow, show proposed paths. For a
migration, identify mixed-version readers and writers, cutover and recovery.
Keep candidate and observed views distinct.

## Bring the owner a decision

Resolve factual questions from source or a bounded experiment. Use established
defaults for reversible details within scope. Escalate competing user outcomes,
new commitments, exceptions to accepted rules and residual risk beyond your
authority. Identify the accountable role if the person is unknown.

- Open with the task, expected result, choice and what stays fixed. Number
  viable options. Recommend one and explain its cost and reversal trigger
  when the evidence supports a preference. Otherwise, state which result
  would change the choice.
  Ask one question that distinguishes the options. A reader should be able to
  predict an effect before reading the implementation details.
- Split independent choices. “Local tests or shared fixtures?” mixes where the
  check runs with where inputs live. Package tests and consumer checks can both
  use shared samples. Compare the risks each check catches first.
- Ask for clarification when assent could cover several choices. Preserve a
  rejected mechanism's underlying requirements unless explicitly withdrawn.
  Record broader principles only when adopted for that scope.

For example, ask “If one dispatcher takes responsibility,
should the alert disappear for the whole shift (1) or stay pending for each
person (2)? I recommend 1 if there is one accountable handler. It requires a
visible assignment and a way to return work to the queue.” The carrier's
reported delay remains visible under either option.

## Close only the decided scope

Write the owner, source, scope, conditions, fallback and remaining checks in the
decision record. Keep the proposal's comparisons. Use
[decision reconciliation](authoring.md#reconcile-an-accepted-decision) to find
stale questions. Preserve frozen review inputs and approved history. Prepare
a successor or flag a conflict when direct correction is outside scope.

| Owner statement | What follows | What stays open |
| --- | --- | --- |
| “Use A on managed hosts and B elsewhere.” | Record both branches. When hosting is decided, link that decision and identify the applicable branch. | Compatibility and adoption evidence for that branch. |
| “Use A only if recovery works.” | Define the probe, owner and passing condition. A failed probe blocks adoption. | Fix and repeat, or return for a new disposition unless an approved fallback applies. |
| “I accept this method signature.” | Mark the precise interface and revision accepted. | Other methods, implementation and release. |

If the PRD still asks which host to choose, link the answer after selection
and retain the recovery test as a separate obligation. A failed check leaves
the gate closed. Report the impact and continue independent work using
[contracts and verification](verification.md). Revisit the choice if evidence
invalidates its premise.
