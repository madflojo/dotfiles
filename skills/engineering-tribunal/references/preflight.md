# Packet preflight

Before freezing or dispatching reviewers, check the inputs against the declared
review purpose. Use existing schema, parser, reference, fixture, and digest checks
where available. Record commands, revision, results, and unavailable checks.

- Resolve the current authority revision and retained blockers. Confirm the
  lifecycle and round are authorized; preflight cannot renew an exhausted round.
- List mandatory sources and review criteria. Resolve their exact revisions and
  locators, including incorporated text rather than summaries alone.
- For implementation-ready contracts, verify declared inputs, outputs, errors,
  state transitions, retry/recovery boundaries, and check-catalog ownership have
  explicit definitions or explicitly governed deferrals.
- Resolve fixture IDs and required-check references uniquely. Verify exact inputs,
  expected results, owners, and requirement mappings where the review requires
  them. Distinguish static fixture checks from executed product behavior.
- Check source closure and packet/source hashes after corrections. Preserve prior
  frozen bytes; do not silently replace evidence already under review.

For a readiness review, unresolved mandatory input gaps block dispatch as a
complete implementation-ready packet. Fix authorized gaps first. A specifically
requested exploratory review may defer readiness-only inputs outside its declared
assessment scope. Record each deferral, owner, and resulting claim limit. All
sources mandatory to the exploratory assessment must still be present and
verified before dispatch under the reviewer contract; declaring a missing
mandatory source does not waive that requirement. Missing checker tooling is
an evidence gap, not a passing result. This preflight does not prove semantic
adequacy, security, reviewer
agreement, or human approval.

## Examples

- **Input:** An implementation-ready packet references a mandatory fixture ID
  absent from the catalog.
  **Result:** Report the missing fixture and block readiness dispatch. Fix it
  within existing authority and rerun the affected checks before freezing.
- **Input:** The user explicitly requests an exploratory contract review while
  readiness-only fixture ownership is unresolved.
  **Result:** Record the deferral and its owner; verify every source required
  for the exploratory contract assessment, then dispatch within that scope.
  Leave implementation readiness unverified. Existing round limits still apply.
