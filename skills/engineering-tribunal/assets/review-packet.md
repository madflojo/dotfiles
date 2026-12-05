# Review packet

- Review ID, lifecycle, round, mode, question, facilitator, reviewer due signal,
  replacement bounds.
- Target and reviewed revision; acceptance criteria and intended next
  checkpoint.
- Applicable rules and actual decision/exception authorities; unknown authority
  gaps.
- Requirements, hard constraints with sources, affected scope/owners, evidence,
  assumptions, unknowns.
- Decision mode: meaningful options, including current state where useful;
  benefits, costs, rationale, consequences.
- Artifact mode: artifact and criteria to assess.

## RACI and coverage

For each concern or risk, record:

- Actual R/A/C/I owner or unknown.
- Reviewer instance and lens.
- Qualification and independence basis.
- Mandatory rule.
- Coverage or omission rationale.

Record acceptance, conflicts, recusals/replacements, and completion outside the
frozen packet.

## Consumer checkpoint

Existing feedback, intended consumer/task, method and criteria, owner/due event,
missing evidence, dependent claims, and response to adverse feedback.

## Source manifest

Record the preflight scope, tested revision, mechanical checks/results, declared
input gaps, and their disposition before freezing. See the
[packet preflight](../references/preflight.md). Structural results are not
semantic review or implementation evidence.

For each source, record its ID, frozen relative path, origin and revision,
SHA-256, and whether it is required or contextual.

Retain exact packet and source bytes. Store packet digest and completion
metadata separately to avoid self-digest mutation. Include prior-round
findings/dispositions when applicable. Freeze all inputs before dispatch; do not
edit this packet during review.
