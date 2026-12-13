# Worked review examples

These are illustrative request/output pairs, not records of executed reviews.
Adapt the format to the task while preserving evidence, independence, rounds,
and actual authority. Read only the example relevant to the current question.

## Focused artifact review

**Input:** "Review a typo-only documentation diff at revision r7. The project
requires independent clarity review. Meaning and behavior are unchanged."

**Output:** "Artifact purpose; focused depth. Assign one fresh Technical
Writer (`technical-writer`) against the exact r7 diff, audience and clarity
criterion. A compact stable brief suffices. Independent review is pending
until that assessment returns; this plan supplies no approval or behavior
verification."

## UI artifact panel

**Input:** "Review the new recovery flow at revision r12. It changes keyboard
interaction, asynchronous states and error copy. Source tests pass, but nobody
has walked the rendered flow. Prepare the review."

**Output:** "Artifact purpose; full panel. Retain UX Designer (`ux-designer`),
Sr. Engineer (`senior-engineer`) and QE Engineer (`qe-engineer`). Add
Technical Writer (`technical-writer`) for recovery copy: four distinct
instances, with qualification/context basis recorded. Supply identical
retained r12 evidence and a keyboard/recovery task. Source inspection can
proceed with declared gaps; usability readiness remains pending actual
intended user observations, for engineers or non-engineers as appropriate. Do
not present predicted user reactions as collected feedback."

## Escalation after the final round

**Input:** "Decision review round 3 assessed revision r19. Two reviewers
prefer option B. Cybersecurity Expert cites an unresolved mandatory
authorization constraint. The author proposes a fourth draft to obtain
agreement."

**Output:** "Round 3 exhausted; no consensus on a permissible recommendation.
Retain r19, the individual recommendations, constraint evidence and finding
history. Escalate the exact authorization requirement and viable remedies to
the competent authority. Do not run round 4 or reset the lifecycle to obtain
agreement. A later draft has no readiness coverage from the r19 assessments;
favorable votes supply neither an exception nor approval."

## Newcomer comprehension

**Input:** "Review this system ADR for architecture and for engineers new to
this subsystem. It changes authorization boundaries."

**Output:** "Retain Staff Engineer, System Architect and SRE; add
Cybersecurity Expert for security impact and Jr. Engineer for requested
comprehension. The junior inspection identifies missing prerequisites,
undefined terms and skipped reasoning. It supplies no technical approval or
actual junior-user evidence."

## PR body and readiness to open

**Input:** "The exact code diff already has applicable review evidence. Check
the PR description and whether it is ready to open."

**Output:** "Focused Engineering Manager delivery check: inspect the body and
complete proposed diff/base/head, verify applicable reviews/checks and expose
unresolved obligations. Reuse unchanged code assessment. This does not approve
new code, imply merge readiness, or grant permission to publish the PR."
