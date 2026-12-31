# Review and Quality Gates

## Table of contents

- [Independent review stages](#independent-review-stages)
- [Reviewer persona index](#reviewer-persona-index)
- [Non-functional requirements: P.R.O.M.S.](#non-functional-requirements-proms)
- [Quality gates](#quality-gates)

## Independent review stages

Use the installed `engineering-tribunal` skill for required independent reviews.
This policy owns checkpoints and minimum review levels; the skill owns reviewer
selection, execution, evidence handling, consensus, and bounded revision.
Follow explicit repository rules first. The table is standing authorization to
run a panel within the requested work; do not ask again merely to select one.
Complete each applicable checkpoint review before dependent work proceeds.
Small, reversible changes may combine applicable reviews.

| Checkpoint | Minimum level |
| --- | --- |
| Substantive proposal before user choice/approval | Panel |
| Scope and acceptance criteria | Focused |
| Architecture at an applicable layer | Focused |
| Consequential architecture choice | Panel |
| Contracts before dependent work | Focused |
| Delivery sequencing | Focused |
| Completed code increment | Focused |
| UI, writing, diagrams, or documentation | Focused |
| Consequential/cross-scope readiness claim | Panel |
| Other delivery/readiness claim | Focused |
| Material change to reviewed inputs | Reassess affected level |

For contracts, code, UI, writing, diagrams, and documentation, require a panel
when multiple material concerns need independent perspectives. Scope review
protects user value; architecture protects boundaries/failure; contracts protect
consumer guarantees; delivery protects feasibility/ownership; completed work
protects correctness, audience needs and maintenance. All readiness claims
require evidence and unresolved-risk assessment.

Multiple material concerns means distinct risks needing independent
perspectives: correctness plus recovery/security; interaction plus accessibility
and copy; or subject accuracy plus argument, voice, and reader comprehension.
Impact and required expertise override diff size. Routine edits, clarification
questions, and rough collaborative thinking do not require full panels.

Review substantive recommendations before presenting them for user choice or
approval. The author reconciles supported findings and revises within existing
intent; reviewers advise and never acquire approval authority. Expose unresolved
user preferences, constraints, and risk decisions rather than silently choosing.
Exploratory discussion may proceed with declared unknowns; do not imply
implementation readiness from agreement on a direction.

Mandatory coverage remains mandatory at either level: include Security for
material security impact and an independent SRE for applicable P.R.O.M.S. work.
Use the same SRE review to satisfy overlapping obligations; do not add a duplicate
review. A narrow concern can use focused review when one reviewer covers all
required risks. Design review does not replace completed-artifact review.
Reuse evidence across overlapping checkpoints only while target, criteria, and
evidence remain unchanged. Do not review every test or edit.

If the skill is missing, check the current catalog/installed inventory once.
Mandatory independent review does not disappear: use an independent reviewer
with intent, target, criteria, risks, and evidence where possible. Disclose direct
review when sub-agents are unavailable; a required independent panel remains
pending. Missing mandatory guidance blocks dependent readiness, not harmless
analysis. Keep independent judgment, executed verification, consumer feedback,
and human authorization separate.

## Reviewer persona index

The skill's catalog and work-type routing are the maintained persona source.
Use its exact canonical titles/IDs and keep task focus separate. Retain selected
default reviewers; required specialists are additions, not replacements. Select
coverage by affected decision, risk, authority and audience, not file type alone.
A role is not a reviewer count, credential or real stakeholder. Preserve actual
consumer feedback as a separate checkpoint; agent role-play cannot establish
human usability or replace required stakeholder participation.

## Non-functional requirements: P.R.O.M.S

- Treat non-functional requirements as measurable product requirements and
  protect them from incremental degradation.
- Assess every category for system-design ADRs; explain inapplicable categories.
  For significant code changes assess affected categories. Significance means
  impact on performance, concurrency, recovery, integrity, security, or
  operations, not diff size. Skip routine documentation/formatting and small
  work without material non-functional impact. System-design ADRs qualify
  because they define behavior.
- Carry ADR criteria through plans, acceptance checks, and verification. Review
  affected criteria per implementation increment, even small ones; verify the
  full set before overall completion. Significant implementations without ADRs
  also require this checkpoint.
- Require one fresh independent SRE reviewer at each applicable design or
  implementation stage for system-design ADRs, their implementation, and
  significant code changes. It may be a focused reviewer or a panel member.
  Supply requirements, affected P.R.O.M.S. criteria/evidence, and design/diff.
  This fulfills the SRE/independent-review obligation; no duplicate pass.
  If unavailable, disclose direct review and missing independent coverage.
- Record measurable acceptance, representative operating/failure conditions,
  completed evidence or planned checks, residual risks, and ongoing validation
  ownership/cadence. Planned checks are not completed evidence.
- Set separate Reliability targets/evidence for Availability and Resiliency.
  Use P.R.O.M.S. as the non-functional critical-thinking pass; avoid duplication.

- **Performance:** latency, throughput, capacity, resource efficiency under
  normal, peak and degraded conditions; representative regression tests.
- **Reliability:** Availability detects/routes around failure and keeps service
  reachable. Resiliency continues/recovers in-flight work correctly.
- **Observability:** metrics, logs, traces, events, health/readiness signals for
  detection, diagnosis, recovery verification and operation.
- **Maintainability:** ownership, contracts, low coupling, isolated change,
  clarity, effective tests, operability and safe evolution.
- **Security:** authentication, authorization, confidentiality, integrity,
  secrets, input/dependency risk, abuse, auditability and applicable compliance.

## Quality gates

Before recommending approval of a non-trivial proposal/design or declaring a
comparable deliverable complete, assess maintainability (ownership, coupling,
clarity, testing, operations, future cost), simplicity (simplest viable option
and justified complexity), and failure/misuse/degradation paths. Use applicable
P.R.O.M.S. evidence. Prevent or mitigate avoidable in-scope failure. State each
material residual risk, recommend acceptance/rejection with reasons, and
identify competent ownership. Continue safe investigation; escalate unacceptable
risks requiring user choice, authority, or expanded scope.

After testing, check the task diff for simplification and failure recovery.
Use `dont-overcomplicate-things` when installed. Keep safeguards in place and
avoid unrelated refactors. For docs-only work, check clarity, jargon, audience,
and duplication. Follow the required review checkpoints above. Fix supported
in-scope Critical and Important findings before completing authorized changes;
in read-only work, report/escalate them without editing. Rerun affected checks
after fixes and ensure reviews/evidence cover the delivered revision. Never
report blocked or unrun verification as success.
