# Review routing

## Contents

- [Choose purpose and depth](#choose-purpose-and-depth)
- [Work-type defaults](#work-type-defaults)
- [Add specialists](#add-specialists)
- [Mixed work and delivery checks](#mixed-work-and-delivery-checks)
- [Coverage and evidence](#coverage-and-evidence)

## Choose purpose and depth

Governing policy decides WHEN review is required and its minimum level; this
reference decides HOW to dispatch. Preserve project/user minima, specialists,
authority and exceptions. Purpose follows the actual question, not the
filename: compare meaningful options for decision review; assess criteria for
artifact review. Brainstorming may use either. Do not invent alternatives for
artifacts.

Focused means ONE fresh independent reviewer covering every required concern.
Panel means at least THREE distinct relevant instances. Decide whether a
focused exception applies before selecting panel defaults; never select a
panel and then prune its seats. Explicit panel requests and consequential
proposals for user choice retain a panel. Multiple material concerns requiring
independent perspectives also require one. A routine bounded correction may be
focused when policy permits; select a qualified canonical role and record why
it covers the whole concern. For example, a typo uses Technical Writer; a
bounded security-only correction may use Cybersecurity Expert if all
applicable concerns are covered.

## Work-type defaults

An architecture decision record (ADR) compares options and records a durable
choice and its consequences. A product requirements document (PRD) defines
the user problem, scope, outcomes and acceptance requirements. SRE means site
reliability engineering; QE means quality engineering. Keep the canonical
reviewer titles SRE and QE Engineer when dispatching.

Use exact [catalog titles and IDs](perspectives.md). These are starting groups
for substantive work, not automatic panels by file extension. Record the
actual work type, review question, next checkpoint and any applicable focused
exception. Commit and PR delivery checks start focused. Other substantive rows
start as panels unless a qualified focused exception applies; a routine
bounded defect report may remain focused QE Engineer. Delivery checks do not
replace required code/artifact review.

Retain the fixed focused lead: QE Engineer for a routine defect report, Sr.
Engineer for commit preparation, Engineering Manager for PR preparation. A
general clarity concern does not rename these defaults. A panel-row routine
exception selects its qualified lead before panel defaults are chosen; it does
not prune already selected defaults. A report with material
technical/reproduction questions uses the substantive defect group below
rather than two seats.

| Work | Roster definition |
| --- | --- |
| System ADR | [system-adr](#system-adr) |
| Product/process ADR | [process-adr](#process-adr) |
| Implementation plan | [implementation-plan](#implementation-plan) |
| Technical spec/proposal | [specification](#specification) |
| PRD | [prd](#prd) |
| Features/user stories | [stories](#stories) |
| Issue/defect report | [defect-report](#defect-report) |
| Commit preparation | [commit-preparation](#commit-preparation) |
| Open a PR | [pr-preparation](#pr-preparation) |
| Own/user/agent code | [own-code](#own-code) |
| Others' code | [external-code](#external-code) |
| API/schema change | [api-change](#api-change) |
| UI/interaction change | [ui-change](#ui-change) |
| Writing/diagrams/examples | [writing](#writing) |
| Skill/agent-policy | [skill-policy](#skill-policy) |
| Automation/workflows | [workflows](#workflows) |
| Operations/migration/CI | [operations](#operations) |

The linked rosters use canonical role IDs. For unlisted work, select relevant
catalog roles against the actual concerns and governing minimum; record why.
Do not add irrelevant seats to reach three. Missing required independent
coverage leaves its checkpoint pending. Definitions apply to the review
question, not merely the file extension.

### System ADR

Defaults: `staff-engineer`, `system-architect`, `sre`.

Add Cybersecurity Expert when security impact is material. Staff Engineer
examines direction/tradeoffs; System Architect examines concrete design.
Neither replaces the other.

### Process ADR

Defaults: `product-manager`, `business-architect`, `senior-engineer`, `sre`,
`business-operations-specialist`.

Business Operations Specialist checks ongoing process work; SRE checks
technical operating/maintenance burden. Business Architect checks capability
and organization boundaries.

### Implementation plan

Defaults: `senior-engineer`, `qe-engineer`, `sre`.

Review implementation feasibility, testable increments, operational
dependencies, rollout and recovery. Engineering Manager is not an automatic
plan default.

### Specification

Defaults: `staff-engineer`, `senior-engineer`, `qe-engineer`.

Review precise contracts, error behavior, compatibility and measurable
acceptance. Add System Architect when concrete system design needs independent
coverage.

### PRD

Defaults: `product-manager`, `senior-engineer`, `qe-engineer`, `sre`,
`cybersecurity-expert`.

Keep operating feasibility and security/abuse requirements visible during
product shaping, with user value and measurable acceptance.

### Stories

Defaults: `product-manager`, `senior-engineer`, `qe-engineer`.

### Defect report

Defaults: `qe-engineer`, `senior-engineer`, `technical-writer`.

For a substantive report, QE checks reproduction/evidence, Sr. Engineer checks
technical claims, and Technical Writer checks an actionable description. These
are three distinct concerns, not an arbitrary third seat. A typo-only routine
report with no material technical question may use focused QE.

### Commit preparation

Defaults: `senior-engineer`.

### PR preparation

Defaults: `engineering-manager`.

Assess BOTH the PR body and readiness to open: explanation, complete diff
scope, intended base/head, applicable code reviews, actual checks and
unresolved obligations. It does not re-review unchanged code or assert merge
readiness. See delivery rules below.

### Own code

Defaults: `senior-engineer`, `qe-engineer`, `engineering-manager`.

### External code

Defaults: `senior-engineer`, `qe-engineer`, `engineering-manager`, `sre`.

The SRE default checks operability and recovery; retain the
same quality criteria as own code and add SRE there whenever its operating
trigger applies. Read-only review grants no permission to repair.

### API change

Defaults: `api-engineer`, `senior-engineer`, `qe-engineer`.

### UI change

Defaults: `ux-designer`, `senior-engineer`, `qe-engineer`.

Define a real intended-user feedback checkpoint: users may be engineers or
non-engineers. Identify the representative population and tasks rather than
inventing a generic user-agent seat. Expert review may proceed with declared
gaps; observed usability cannot clear without the required real-user evidence.

### Writing

Defaults: `technical-writer`, `senior-engineer`, `ux-designer`,
`junior-engineer`.

Always retain Jr. Engineer for substantive technical writing, diagrams and
code examples, solely for understandability. Expert roles retain
technical/design judgment; this is not evidence from actual junior readers.

### Skill policy

Defaults: `senior-engineer`, `qe-engineer`, `technical-writer`.

Technical Writer checks executable instruction clarity alongside engineering
and QE. Engineering Manager is not automatic here; add it only for material
ownership, delivery coordination or decision-process changes.

### Workflows

Defaults: `sre`, `senior-engineer`, `qe-engineer`.

Use the operating group for automation/workflow behavior. A combined skill and
operating workflow retains both applicable groups; do not relabel work to omit
required coverage.

### Operations

Defaults: `sre`, `senior-engineer`, `qe-engineer`.

## Add specialists

Specialists are ADDITIONS to the selected default group. Never replace or
remove a default seat to fit a specialist or budget. Record default roles
separately from additions and the trigger for each. If a required role is
already a default, assign its specialist focus there; do not add a duplicate
merely for the label. One instance never counts as several independent seats.
Material independent concerns may justify distinct instances of the same
canonical role with separate focus; record why, not invented job titles.

| Trigger | Add when not already present |
| --- | --- |
| Material security impact | Cybersecurity Expert |
| System-design/P.R.O.M.S. duty or material operating impact | SRE |
| API or schema contract semantics/compatibility | API Engineer |
| Material interaction/accessibility/visual hierarchy | UX Designer |
| Substantial user-facing wording, voice or explanation | Technical Writer |
| Material capability or organizational boundary | Business Architect |
| Material ongoing business-process operation | Business Operations Specialist |
| Independent concrete system-design coverage | System Architect |
| Requested/newcomer comprehension of ADRs/specs/plans/examples | Jr. Engineer |
| Material coordination, ownership or decision process | Engineering Manager |

Required specialists are not waived by missing tools, budget or a familiar
reviewer's general expertise. Missing qualification/context leaves the
affected coverage pending. Preserve actual human/stakeholder consultation
requirements.

If independent additions make a focused roster exceed one, reassess depth. Use
the relevant panel defaults and add specialists, or assemble a justified panel
of at least three for that question. There is no two-reviewer panel. Retain
the original focused default in the expanded roster; never pad with an
irrelevant seat. If no justified panel is available, report pending coverage.
A focused exception is not a way to remove already selected defaults or
required experts.

## Mixed work and delivery checks

Classify one primary work type for each named review question. An embedded
risk adds its specialist; it does not automatically import every other preset.
If separate deliverables/questions are reviewed together, retain the union of
their applicable defaults, deduplicate identical role obligations, and add
specialists. Keep each question and checkpoint visible. Do not relabel work to
evade a group.

Example: an implementation plan changes an API authorization model, migrates
credentials with rollback, and changes an accessible recovery screen/error
copy. Retain Sr. Engineer, QE Engineer and SRE. Add API Engineer,
Cybersecurity Expert, UX Designer and Technical Writer. This is one combined
plan panel with seven distinct instances, not several overlapping panels or a
three-seat substitution. Its question remains plan feasibility; implementation
and rendered-user evidence are separate later checkpoints.

Commit/PR preparation reviews the delivery artifact. Reuse an earlier code
review only for the exact unchanged target/diff, criteria and evidence it
assessed; check partial staging and actual PR base/head. Unreviewed
substantive code first receives its applicable code/risk group. A material
later edit reopens affected review; it does not require reviewing every test
or edit or restarting rounds. A commit, review or PR preparation does not
authorize push, publication or merge. Apply the same quality standard to own
and others' code; third-party review remains read-only unless repair is
separately authorized.

## Coverage and evidence

Use [selection](selection.md) to validate the roster before dispatch. Catalog
roles are analytical responsibilities, not credentials or actual authorities.
Consumer feedback remains separate from predicted reader problems.

Focused evidence: retain question/intent, exact target revision or diff
snapshot, criteria, required risks, source/evidence limits, and reviewer
identity. A short brief is enough when it identifies stable inputs; record a
hash or exact diff where a revision alone would not identify uncommitted work.
Full packet mechanics apply if governing rules or evidence risk require them.

Panel evidence: all reviewers receive the same retained question, options or
criteria, constraints, target/source snapshots and manifest, plus verified
packet/source digests. Keep same-round peer conclusions isolated. The role
instructions can differ; the evidence and decision question cannot.

Declare exploration versus readiness explicitly. Missing implementation
details can be acceptable for evaluating a direction, while blocking a
dependent implementation-ready claim. Source/schema checks do not prove
usability, rendered behavior, factual completeness, or runtime recovery.
Include concrete reader/operator tasks, observed artifact evidence, and gaps.
Do not fabricate browser execution or user feedback when those
tools/participants are absent.
