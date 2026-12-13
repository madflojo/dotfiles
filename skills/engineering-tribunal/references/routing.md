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

Use exact [catalog titles and IDs](perspectives.md). These are starting groups
for substantive work, not automatic panels by file extension. Record the
actual work type, review question, next checkpoint and any applicable focused
exception. Issue/defect reporting and commit/PR delivery checks start focused;
the other rows start as panels unless the focused exception applies. These
delivery checks do not replace a required code/artifact panel.

The focused rows already select one default role: retain QE Engineer for an
issue/defect report, Sr. Engineer for commit preparation, and Engineering Manager
for PR preparation. A general clarity concern does not rename these defaults.
The routine focused exception for a panel row selects its qualified lead before
panel defaults are chosen; it does not replace a focused-row default.

| Work | Default role IDs |
| --- | --- |
| System ADR | staff-engineer, senior-engineer, sre |
| Product/process ADR | product-manager, business-architect, senior-engineer |
| Implementation plan | engineering-manager, senior-engineer, qe-engineer |
| Technical spec/proposal | staff-engineer, senior-engineer, qe-engineer |
| PRD | product-manager, senior-engineer, qe-engineer |
| Features/user stories | product-manager, senior-engineer, qe-engineer |
| Issue/defect report | qe-engineer |
| Commit preparation | senior-engineer |
| Open a PR | engineering-manager |
| Own/user/agent code | senior-engineer, qe-engineer, engineering-manager |
| Others' code | senior-engineer, qe-engineer, engineering-manager |
| API/schema change | api-engineer, senior-engineer, qe-engineer |
| UI/interaction change | ux-designer, senior-engineer, qe-engineer |
| Technical writing/diagram | technical-writer, senior-engineer, ux-designer |
| Skill/policy/workflow | senior-engineer, qe-engineer, engineering-manager |
| Operations/migration/CI | sre, senior-engineer, qe-engineer |

For unlisted work, select relevant canonical roles against the actual concerns
and governing minimum; record the rationale instead of inventing a persona. Do
not add irrelevant seats to reach three. If required independent coverage
cannot be assembled, keep that checkpoint pending and escalate the gap.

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
| Material business process or organizational boundary | Business Architect |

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
copy. Retain Engineering Manager, Sr. Engineer and QE Engineer. Add API
Engineer, Cybersecurity Expert, SRE, UX Designer and Technical Writer. This is
one combined plan panel with eight distinct instances, not several overlapping
panels or a three-seat substitution. Its question remains plan feasibility;
implementation and rendered-user evidence are separate later checkpoints.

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
