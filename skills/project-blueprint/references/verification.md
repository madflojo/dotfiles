# From an agreed boundary to a verified increment

## Make the contract usable by both sides

Start with the smallest real caller. Write one successful exchange and one
failure with exact inputs, returned values, durable effects and what the caller
can do next. Include the required permissions. Walk an existing consumer
through a change before calling it compatible.

- For a service, link the owning API or message schema. Specify ordering,
  delivery guarantees, timeouts, version negotiation and retry behavior where
  relevant. Show how an older consumer handles new values.
- For a package, class or method, show a call site, types, validation and
  errors. Try constructing an invalid request. If one method takes four
  optional fields but exactly one is legal, compare separate operations with
  a validated union. Compare caller mistakes and maintenance costs.
- For storage, name the writer, identity, constraints and transaction boundary.
  Cover migration, coexistence and recovery. Point to exact schemas or code.
  Keep rationale in the decision record and behavior in the owning spec.

For each shared boundary, name one authoritative spec and its maintainer.
Give both teams the same revision, example exchanges and unresolved assumptions.
Link that source from dependent specs. Identify what can proceed independently
and what waits. A reader can prepare malformed input fixtures while the write
policy is open. Hold writes that assume an answer. When the contract changes,
compare both callers against the new revision and rerun affected checks before
integration. Escalate incompatible commitments to the decision owner.

## Exercise the failures that change the design

Pick applicable cases. For each, specify what remains true, what the caller sees
and how to establish the result independently. Adapt these examples to the
accepted domain rules.

| Scenario | Contract to consider | Probe |
| --- | --- | --- |
| Partial read | Keep the last complete observation with its age. Show unknown if none exists. | Interrupt the second page. Check that unseen entries remain, then complete a refresh. |
| Acknowledged fault | Track responsibility separately from observed health. | Acknowledge, reopen and verify the fault remains visible until a clean observation. |
| Concurrent edit | Bind confirmation to the reviewed revision. | Change a target after preview. Check for conflict and inspect every affected ID. |
| Lost response after a write | Preserve operation identity. Reconcile uncertain effects before replay. | Stop after downstream acceptance, restart and compare durable receipts and recipient effects. |
| Destructive cleanup | Check eligibility at execution and bound the affected set. | In an isolated fixture change eligibility after selection. Verify protected records survive. |

A local success record may be absent after an external system commits. Check
whether the destination supports deduplication or authoritative lookup. If no
safe retry can be established, expose the unknown outcome, suspend automatic
replay and identify who can reconcile it. State how a legitimate new operation
differs from a retry.

## Use a trial to narrow a choice

Run a trial only if its result could change the choice. Follow the
[scratch safeguards](authoring.md#test-consequential-decisions-with-scratch-prototypes).
Here is an illustrative comparison for a catalog that must process the original
selection while inventory changes.

1. Decide in advance to reject any path that silently substitutes an item.
   Compare fresh page reads and a stable snapshot over the same ordered data.
2. Start with IDs 1, 2, 3 and 4. After reading 1 and 2, replace 4 with 5 from
   another connection. Finish the read and compare the actual IDs.
3. Suppose fresh reads return 1, 2, 3 and 5 while the snapshot retains 4.
   Both counts pass. Drop unguarded paging from the shortlist. Test a revision
   check that detects the change if restarting is acceptable.
4. The example establishes why counts are insufficient. A snapshot's cost,
   client behavior on conflict and the choice of public API still need separate
   evidence or judgment. Record actual trial results only after running it.

## Deliver a thin slice and check the outcome

1. Choose one useful action across the necessary boundaries. Link the stable
   requirement, applicable decision, model elements, contract and acceptance
   check in existing work items. Separate prerequisites from independent work.
   A parser alone cannot establish that canceling an import leaves no records.
2. Have a consumer walk the exchange and an operator walk recovery. Seek
   independent review for material tradeoffs. Record untested assumptions and
   missing feedback. Confirm the intended scope before implementing.
3. Check local invariants, compatibility at the boundary and a complete user
   action including interruption and recovery. Record revision, environment,
   inputs, expected and actual effects, evidence and gaps. Repeat affected
   checks after changes. Keep planned, failed and passing checks distinct.
4. Set rollout criteria, stop signals, responsible role and recovery procedure.
   If data cannot be rolled back, plan a tested restore or forward repair.
   Check that operators can reach the procedure during the failure. Keep
   release authorization and deployment observation explicit.
5. Distinguish acceptance from impact. A canceled import leaving zero writes
   can pass today. To tell whether users make fewer corrections,
   compare rates over a defined period against a baseline. Name the report,
   owner and missing measurements.
   [Report readiness](authoring.md#report-incremental-readiness) for this
   increment and update current CALM state only with matching evidence.
