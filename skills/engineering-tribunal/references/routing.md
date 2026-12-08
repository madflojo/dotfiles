# Review routing

## Contents

- [Two independent choices](#two-independent-choices)
- [Dispatch defaults](#dispatch-defaults)
- [Coverage and evidence](#coverage-and-evidence)

## Two independent choices

The governing policy decides WHEN review is required and its minimum level.
This reference decides HOW to dispatch it. Apply project/user minima first;
select defaults below only where policy is silent. A policy-required focused
review may need a panel if required independent concerns cannot be covered by
one qualified reviewer; record the reason. Explicit panel requests use a panel.

Purpose follows the question, not the file extension: a migration alternatives
question is decision review; checking a migration plan is artifact review.
Brainstorming can use either purpose. Architecture is not automatically a
choice between options. Do not invent alternatives for artifact review.

## Dispatch defaults

| Work/impact | Depth | Example lenses |
| --- | --- | --- |
| Narrow reversible correction | Focused | Subject/audience |
| Bounded accepted-contract work | Focused | Engineering/specialist |
| Substantive options for user choice | Panel | Subject, interests, risk |
| Code: correctness/recovery/security | Panel | Engineer, Testing, SRE |
| UI: interaction/accessibility/copy | Panel | UX, Engineer, Copy |
| Writing: facts/argument/voice/audience | Panel | Subject, Copy, Clarity |
| Architecture: semantics/deployment/visuals | Panel | Arch, SRE, Visual |
| Cross-scope/consequential readiness | Panel | Subject, Testing, Risk |

Table examples are risk combinations, not mandatory panels by artifact type.
Panel is the full-panel level below. Add Security for material security impact;
use the full lens definitions rather than treating abbreviated table labels as
credentials. Writing voice belongs to Copywriting and the author's requirements.

Focused means ONE fresh independent reviewer covering all required concerns.
Full panel means at least THREE distinct relevant instances, covering subject
expertise, affected interests/constraints, and delivery/operations/risk. Combine
qualified lenses but never count one instance twice. Add seats for unmet
mandatory expertise; do not create irrelevant seats merely to increase count.
A narrowly scoped security fix can use a qualified focused Security/Engineering
review unless policy requires a panel or other risks need independent coverage.

## Coverage and evidence

Use [perspectives](perspectives.md) and [selection](selection.md). Material
security concerns require Security coverage; material operating P.R.O.M.S.
concerns require SRE. Preserve required human or stakeholder participation.
Actual consumer feedback remains separate from predicted reader problems.

Focused evidence: retain question/intent, exact target revision or diff snapshot,
criteria, required risks, source/evidence limits, and reviewer identity. A short
brief is enough when it identifies stable inputs; record a hash or exact diff
where a revision alone would not identify uncommitted work. Full packet mechanics
apply if governing rules or evidence risk require them.

Panel evidence: all reviewers receive the same retained question, options or
criteria, constraints, target/source snapshots and manifest, plus verified
packet/source digests. Keep same-round peer conclusions isolated. The role
instructions can differ; the evidence and decision question cannot.

Declare exploration versus readiness explicitly. Missing implementation details
can be acceptable for evaluating a direction, while blocking a dependent
implementation-ready claim. Source/schema checks do not prove usability,
rendered behavior, factual completeness, or runtime recovery. Include concrete
reader/operator tasks, observed artifact evidence, and gaps. Do not fabricate
browser execution or user feedback when those tools/participants are absent.
