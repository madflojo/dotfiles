# Model architecture and change in CALM

A snapshot describes one architecture state. A timeline orders snapshots
as the design changes. A project-context decorator links a snapshot to the
intent, principles and requirements that explain it.

| Level | What belongs in CALM | What to link |
| --- | --- | --- |
| 1 · Platform | Platforms, systems, responsibilities, boundaries, dependencies, and applicable rules and guidelines | PRD principles and detailed workload models |
| 2 · Service and deployment | Runtime inventory, service or monolith boundaries, jobs, event processing, hosting, datastore choices, interfaces, and flows | Exact interface contracts, deployment configuration, and lower-level models |
| 3 · Implementation | Meaningful components, responsibilities, interactions, and data ownership | Exact table and column definitions, migrations, packages, classes, methods, libraries, and specs |

A small system can represent adjacent levels in one model. Link a detailed model
where a boundary needs independently maintained depth.

## Change and observation

- Inspect the source and qualify baseline claims. Repository source supports a
  source-inspected claim. Deployment needs a named environment, scope, effective
  date, matching revision or digest, and fresh observation.
- Compare candidates and diffs in the proposal. Show affected levels and
  material P.R.O.M.S. tradeoffs. Keep exact behavior and tests in the spec. Use
  a standalone snapshot for greenfield design without an observed baseline.
- Record the accountable person’s decision. An accepted decision
  links the approved CALM snapshot bytes and captures conditions and fallback.
  Preserve the original digest and disposition. Treat changed snapshot bytes as
  unapproved until a fresh disposition covers them. Check projected facts
  against their canonical sources before refreshing source digests. Updating a
  decorator or rebuilding the handbook cannot transfer approval or observation.
- In a scoped timeline, significant moments link snapshots and decisions. Date
  observed moments with their effective date and leave planned moments undated.
  Move the current moment only with evidence for the complete modeled scope. A
  partial rollout needs a snapshot representing the mixed state. Verified
  rollback adds a dated moment for the restored model and preserves intervening
  history.
- Run pinned CALM validation and disclose unavailable checks. Conformance
  establishes model structure and references. Operational claims need evidence
  in the claimed scope.

## Project context

Use [the project-context schema](../assets/schemas/project-context.schema.json)
with one explicit architecture target. Author enduring intent, principles, and
requirements in the numbered PRD or established canonical Markdown. Copy
those facts into the decorator with stable IDs and canonical path-and-fragment
links. Associate applicable CALM element IDs from the target. Distinguish rules
from guidelines, and record NFR conditions, measurable targets or measurement
gaps, and acceptance criteria where defined. Link verification to the owning
test plan or evidence. Review the meaning against the source and reconcile the
projection whenever it changes.

| Field | Required shape |
| --- | --- |
| `$schema` | Identifier `https://project-blueprint.invalid/schema/project-context.json`. The builder resolves the packaged schema locally. |
| `unique-id`, `type`, `target-type` | Stable decorator identifier, the literal `project-context`, and the optional one-element array `["architecture"]`. |
| `target`, `applies-to` | One-element array with a CALM path relative to the decorator, and a nonempty array of unique IDs belonging to that target. |
| `data` | Contains the arrays `intent`, `principles`, `functionalRequirements`, and `nonFunctionalRequirements`. Include at least one intent entry. Other arrays may be empty while project requirements are being defined. |
| Each entry | Unique `id`, concrete `statement`, relative Markdown `source` with a fragment, and optional `elements` from the same CALM target. Principles require `strength` set to `rule` or `guideline`. Non-functional requirements need a `concern` value from the schema. Requirements can use `verification` to link selected Markdown evidence or a check by path and fragment. |
