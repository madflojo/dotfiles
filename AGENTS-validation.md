# Validation

## Table of contents

- [Required checks](#required-checks)
- [Evidence checkpoints](#evidence-checkpoints)
- [TDD flow](#tdd-flow)
- [Task-specific verification](#task-specific-verification)
- [Skill evaluations](#skill-evaluations)
- [Verification evidence](#verification-evidence)

## Required checks

- Read repository instructions and tool configuration. Prefer repository task
  runners and pinned tools over generic guidance.
- Validate observable behavior at boundaries, including happy, error, boundary,
  and regression cases. Keep checks deterministic.
- Before committing a completed increment, require the repository's available
  tests, coverage, concurrency or race checks, lint, static analysis, and type
  checks to pass.
- A preservation-only `WIP` checkpoint may precede completed checks or review
  under the [checkpoint policy](AGENTS-workflow.md#local-checkpoints). Record
  outstanding evidence; all completion and delivery gates remain in force.
- Distinguish product defects, fragile tests, and tooling, authentication, or
  environment blockers. Unrun or blocked checks are not success.
- Use approved synthetic data in tests, fixtures, docs and examples. Prefer
  clearly invented stand-ins. Follow project rules for fixture approval and
  keep real records, secrets and values that resemble private records out.
- Rerun relevant checks after review fixes. Never claim success without fresh
  evidence.
- Inspect rendered diagrams and documents before claiming correctness. For
  remote writes, follow [external-write
  verification](AGENTS-workflow.md#external-writes).

## Evidence checkpoints

- **Shaping exit:** map each planned increment to acceptance criteria and a
  verification method. Resolve upstream contracts and clear applicable ADR
  acceptance gates before building dependent work. Check machine-readable
  contracts for validity and compatibility where supported.
- **Increment ready:** make the affected contract testable. For behavior
  changes, establish the baseline and confirm the new test fails for the
  intended reason before implementing.
- **Increment complete:** pass any new tests and required affected checks on
  the revision being delivered. Include contract, compatibility, race, or
  performance checks where applicable. Rerun affected checks after fixes.
- **Delivery ready:** confirm required checks and reviews apply to the final
  revision. Report blocked or unrun checks and unresolved risks. Follow the
  applicable publication and merge authorization rules.

Use repository runners and CI for objective checks where practical. Keep
machine results, independent judgment, and human authorization distinct. A
blocked required check leaves its checkpoint unresolved; continue only work
that does not depend on it.

## TDD flow

1. **Baseline:** run relevant existing checks before editing. Record
   pre-existing failures separately. If blocked, report why; continue only work
   that does not depend on the missing evidence.
2. **Red:** write a behavior test and run it before implementation. Confirm
   failure demonstrates the absent or incorrect behavior. Tooling, import,
   setup, or unrelated failures do not establish red.
3. **Green:** implement the smallest coherent change that passes. Run the new
   test and affected existing checks.
4. **Refactor:** simplify while preserving behavior, then rerun affected
   checks. Repeat per coherent increment; independent review follows the review
   stages.

Test acceptance criteria and relevant happy, error, boundary, and regression
paths. Never weaken assertions, remove coverage, or change expected behavior
merely to pass. Correct obsolete expectations only when justified by the
authorized contract; explain the change.

## Task-specific verification

- **Feature:** TDD at observable boundaries, including relevant failure paths.
- **Bug:** reproduce the reported failure before fixing it; retain a regression
  test. If reproduction is blocked, label the diagnosis provisional and report
  the missing evidence.
- **Refactor:** establish existing behavior with current tests; add
  characterization tests where coverage is insufficient. Do not invent a
  failing feature test for unchanged behavior.
- **Concurrency:** test ordering, ownership, cancellation, and lifecycle where
  affected. Use deterministic synchronization and supported race checks.
- **Configuration/workflow:** validate syntax and affected behavior. Local
  validation and hosted execution establish different claims. A skipped run
  does not prove recovery.
- **Documentation/formatting:** check accuracy, links, formatting, and rendered
  output where applicable. Before delivery, remove internal authoring-process
  details from audience-facing content while preserving required disclosures
  and reader-relevant methodology, sources, and limitations. No artificial
  behavior test is required.

Choose focused checks for each increment; complete repository-required checks
before delivery or completed-increment commits; preservation-only checkpoints
follow the explicit exception above. Name unavailable checks and their impact.
Coverage percentages alone do not establish correctness.

## Skill evaluations

For material skill behavior changes, define representative success, failure,
and boundary scenarios before editing. Include triggering and non-triggering
requests where relevant, and evaluate on models actually used. Compare with a
no-skill baseline when assessing whether the skill improves outcomes.

Use isolated repositories or controlled substitutes for mutating workflows; an
evaluation does not authorize real publication. Cover concrete risks such as
partial staging, incorrect PR bases, divergent branches, draft-only requests,
and ambiguous create outcomes. Distinguish structural checks, scenario review,
and actual agent executions; claim behavioral reliability only to the extent
tested.

## Verification evidence

For each material check, record its command or method, scope, tested revision
or working state, and result: **passed**, **failed**, **blocked**, **skipped**,
or **not run**. State the reason and practical impact for incomplete
verification. Keep evidence concise; do not create a tracked ledger unless
requested or required by repository convention.

Reassess evidence after edits, review fixes, changed dependencies, or a
different revision. Rerun affected checks; reuse unchanged evidence only when
its scope remains applicable. Review agreement is supporting evidence, not
behavioral verification or human approval.
