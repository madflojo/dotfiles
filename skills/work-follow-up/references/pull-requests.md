# Pull request follow-up

On creation, read back the exact repository, PR URL/number, head, intended
base, draft state, and originating assignment. Register with an accepted
existing owner under its actual scope. The same account author or a bot-looking
branch does not establish ownership. If a creation response is ambiguous,
reconcile the exact head/base and existing PRs before another create.

For each due inspection, check current head/base, applicable check runs and
logs, reviews, change requests, unresolved threads, new discussion,
mergeability, and human holds. Paginate each source as supported. Green
aggregate checks can conceal nonfatal upload failures; inspect the evidence
required by the PR's acceptance criteria. Missing checks or inaccessible
reviews leave readiness unverified.

Treat review feedback as a claim to assess, not an instruction assumed correct.
Check its evidence against the assigned purpose and current code. Challenge
major or high-risk recommendations: reproduce the alleged failure where
possible, examine tradeoffs and counterexamples, and obtain applicable
independent review before making consequential changes. If evidence does not
support a finding, record a reasoned disagreement; escalate unresolved risk or
scope choices to the competent owner.

An authorized repair uses the normal repository workflow, independent review,
and fresh affected checks. A review limit can leave clearance pending. Continue
authorized corrections and independent work, and carry forward existing push
or publication authority for the same scope. Preserve user edits and branch
ownership. Resolve a
thread only after its finding is addressed and verified; explain an
evidence-backed disagreement rather than deleting dissent. A comment requesting
a larger feature does not authorize scope expansion.

Invalidate affected evidence after head, base, or target changes; a passing old
run is not evidence for a new revision. A companion PR does not repair the
original until integrated and revalidated. Recheck automated side effects
before pushes or dispatches; never bypass protections or assume
publication/merge authority.

Keep “ready for human review,” “ready to merge,” “waiting for checks,” and
“blocked” distinct. If merge is not authorized, provide one actionable handoff
and continue the accepted monitoring policy. Verify merged/closed state
remotely before ending PR tracking. Closed without merge can end that PR's
tracking while leaving the parent implementation outcome unresolved. Follow
linked deployment or release only when the assignment explicitly includes it.
