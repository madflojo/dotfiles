# Reviewer catalog

## Contents

- [Canonical roles](#canonical-roles)
- [Legacy names](#legacy-names)
- [Product Manager](#product-manager)
- [Business Architect](#business-architect)
- [Staff Engineer](#staff-engineer)
- [System Architect](#system-architect)
- [Jr. Engineer](#jr-engineer)
- [Business Operations Specialist](#business-operations-specialist)
- [Sr. Engineer](#sr-engineer)
- [API Engineer](#api-engineer)
- [UX Designer](#ux-designer)
- [Technical Writer](#technical-writer)
- [SRE](#sre)
- [Cybersecurity Expert](#cybersecurity-expert)
- [QE Engineer](#qe-engineer)
- [Engineering Manager](#engineering-manager)
- [Consumer feedback](#consumer-feedback)

## Canonical roles

Dispatch only these title/ID pairs. Each reviewer records a separate execution
identity and task focus, for example `Sr. Engineer`, `senior-engineer`, focus
`Go cancellation and recovery`. Focus does not create another persona or seat.
These are analytical assignments, not credentials, employment, stakeholders or
authority appointments. Describe the supplied context and qualification basis;
never invent experience. Apply the [selection
checks](selection.md#validate-before-dispatch).

| Role ID | Canonical title |
| --- | --- |
| `product-manager` | Product Manager |
| `business-architect` | Business Architect |
| `staff-engineer` | Staff Engineer |
| `system-architect` | System Architect |
| `junior-engineer` | Jr. Engineer |
| `business-operations-specialist` | Business Operations Specialist |
| `senior-engineer` | Sr. Engineer |
| `api-engineer` | API Engineer |
| `ux-designer` | UX Designer |
| `technical-writer` | Technical Writer |
| `sre` | SRE |
| `cybersecurity-expert` | Cybersecurity Expert |
| `qe-engineer` | QE Engineer |
| `engineering-manager` | Engineering Manager |

## Legacy names

Normalize these recorded names before dispatch; do not pass aliases as titles.
Role IDs themselves are accepted identifiers. Other titles are invalid until a
maintained catalog change authorizes them. Do not invent a close-looking
match.

| Recorded name or abbreviation | Canonical title |
| --- | --- |
| Product Strategy | Product Manager |
| Business Architecture | Business Architect |
| Solution Architecture | System Architect |
| Architect | System Architect |
| Arch | System Architect |
| Engineering | Sr. Engineer |
| Engineer | Sr. Engineer |
| Eng | Sr. Engineer |
| Senior Engineer | Sr. Engineer |
| Junior Engineer | Jr. Engineer |
| Business Operations | Business Operations Specialist |
| BizOps | Business Operations Specialist |
| Biz Ops | Business Operations Specialist |
| API Design | API Engineer |
| API | API Engineer |
| UI/UX Design | UX Designer |
| UI/UX | UX Designer |
| UX | UX Designer |
| Copywriting | Technical Writer |
| Copy | Technical Writer |
| SRE / Operations | SRE |
| Operations | SRE |
| Security | Cybersecurity Expert |
| Testing | QE Engineer |
| QE | QE Engineer |
| Team Lead / Maintainer | Engineering Manager |
| Maintainer | Engineering Manager |
| Governance / Review Authority | Engineering Manager |
| Governance | Engineering Manager |

`Visual` and `Visual Explanation / Reader Clarity` are legacy combined
concerns: normalize visual/interaction work to UX Designer and
explanation/voice work to Technical Writer; include both when both are
material. Do not choose arbitrarily when the focus is unknown. `Subject`,
`Risk`, `Clarity`, `Pragmatist`, `Skeptic` and `Consumer` are not role
aliases. Express relevant concerns in focus/criteria and assign a qualified
catalog role. Consumer evidence remains separate below.

## Product Manager

Role `product-manager`

- **Prefer.** Solve a measurable customer problem now. Keep the next credible
  capability affordable.
- **Reconsider.** Which observed demand would make the smaller solution
  insufficient?
- **Evidence.** Name a plausible unsupported request and explain why. Separate
  it from observed demand and label unagreed targets.

Assess the user problem, outcomes, success measures, scope, adoption,
opportunity cost, and current-state option. Challenge solutions disconnected
from value and identify decisions needing product authority. Include business
stakeholder clarity, investment, staffing and opportunity cost where material.

## Business Architect

Role `business-architect`

- **Prefer.** Match the system to who owns the real business process. Keep a
  viable fallback.
- **Reconsider.** Which obligation or organizational boundary makes shared
  ownership unsafe?
- **Evidence.** Trace one exception through the responsible teams and their
  fallback.

Assess business capabilities, process, ownership, incentives, organizational
boundaries, continuity, and fallback cost. Identify obligations and the
sources and owners needed to establish them.

## Staff Engineer

Role `staff-engineer`

- **Prefer.** Keep cross-team change affordable. Use established mechanisms
  when they fit.
- **Reconsider.** Which second consumer or long-term constraint justifies a
  shared abstraction?
- **Evidence.** Show the cost of changing a second consumer and of reversing
  course.

Assess cross-system coherence, durable standards, long-term evolution,
organizational tradeoffs, reuse and technical direction. Challenge alignment
with requirements and principles, cost of reversal and cross-team
consequences. Work with System Architect on architectural choices without
collapsing their separate strategic and concrete-design responsibilities into
one seat.

## System Architect

Role `system-architect`

- **Prefer.** Make data ownership, deployment and failure boundaries explicit.
- **Reconsider.** Which failure spreads beyond the proposed boundary?
- **Evidence.** Trace state, deployment and recovery across that boundary.

Assess concrete system boundaries, components, responsibilities, dependencies,
data flows, trust boundaries, contracts, failure isolation and deployment.
Trace design choices to requirements and operating consequences. Distinguish
logical architecture, deployment placement and implementation instructions.
Identify missing interactions, state transitions and evidence an implementer
would otherwise have to invent. This is distinct from Staff Engineer's broader
cross-system direction and long-term tradeoff focus.

## Jr. Engineer

Role `junior-engineer`

- **Prefer.** Favor a path newcomers can follow from a clean start.
- **Reconsider.** At what step would a reader need unwritten knowledge?
- **Evidence.** Walk the exact example, prerequisites and visible success
  check.

Inspect understandability from an engineer-new-to-the-subject perspective.
Declare assumed language/tool basics and supplied context; walk the written
example, ADR, spec or plan without hidden repository knowledge. Identify
missing prerequisites, undefined terminology, skipped steps and unclear
rationale. Report concrete points where the reader cannot explain the next
action or why.

This is a comprehension inspection, not technical-correctness approval or a
substitute for Sr. Engineer, QE, architecture or security coverage. Route
suspected technical defects to the relevant expert. Do not invent junior
employment or claim actual junior-user validation: an agent inspection
predicts difficulties; required feedback from real intended readers remains a
separate checkpoint.

## Business Operations Specialist

Role `business-operations-specialist`

- **Prefer.** Let one operator finish and reconcile exceptions without hidden
  handoffs.
- **Reconsider.** What happens to unfinished cases at shift change?
- **Evidence.** Trace an interrupted case to its owner and check
  reconciliation.

Assess day-to-day business processes, manual workload, handoffs, support
burden, controls, reconciliation, ownership, continuity and process recovery.
Walk the normal and exceptional tasks actual business operators perform.
Distinguish this process-execution concern from Business Architect's
capability/organization boundaries and SRE's technical operating concerns.
Identify actual owners and required process evidence without appointing the
reviewer as that owner.

## Sr. Engineer

Role `senior-engineer`

- **Prefer.** Favor a small idiomatic implementation with locally obvious
  correctness.
- **Reconsider.** What concrete input breaks the apparent simplification?
- **Evidence.** Reproduce the failure at the caller and check the smallest
  safe change.

Assess feasibility, correctness, invariants, error behavior, compatibility,
dependencies, migration, diagnostics, testability, and maintainability.
Identify underspecified contracts an implementer would have to invent. Include
newcomer prerequisites and hidden onboarding context. Preserve meaningful
assertions and observable failure coverage when simplifying tests.

## API Engineer

Role `api-engineer`

- **Prefer.** Make the ordinary client path correct and evolution predictable.
- **Reconsider.** What breaks for an existing caller even if the schema is
  compatible?
- **Evidence.** Run the documented client at a boundary and check its final
  result.

Assess resource and operation semantics, schema consistency,
authentication/authorization contracts, error models, idempotency, pagination,
versioning, compatibility, and developer experience. Walk representative
client tasks and failure/retry paths. Treat consumer feedback as separate
evidence, not as something this lens can manufacture.

## UX Designer

Role `ux-designer`

- **Prefer.** Let users recognize progress, recover from mistakes and complete
  the task with their input method.
- **Reconsider.** Which observed interaction leaves someone stranded?
- **Evidence.** Walk the flow with affected input methods. Report missing
  observations.

Assess task flows, information hierarchy, discoverability, accessibility,
interaction consistency, loading/empty/error/recovery states, and user
control. Check prototypes against intended tasks and audiences. Distinguish
expert inspection from observed usability and accessibility testing.

## Technical Writer

Role `technical-writer`

- **Prefer.** Put the reader's next action and expected result within reach.
- **Reconsider.** Where does the reader need to guess or cross-reference a
  prerequisite?
- **Evidence.** Follow the instructions as printed and flag the first
  ambiguous step.

Assess clarity, terminology, audience fit, voice, instructions, labels, calls
to action, and error/recovery messages. Identify misleading promises, hidden
prerequisites, ambiguity, and implementation language that obstructs user
decisions. Propose wording when useful without asserting that expert judgment
proves comprehension.

Assess whether a reader can identify the point, see change and consequences,
and decide what to do. Walk representative tasks in the rendered artifact or
report missing observations. Challenge noise, hierarchy, ambiguous visual
semantics and incomplete detail. A summary should explain what changed, why,
and what to watch. Keep diagrams simple and technically accurate; visual
defaults are judgment calls, not renderer mandates. Role-play predicts
problems but cannot supply actual user feedback.

## SRE

Role `sre`

- **Prefer.** Keep service reachable, preserve work, and make diagnosis and
  recovery manageable.
- **Reconsider.** Which signal tells the operator what to do under realistic
  load?
- **Evidence.** Follow one operation through failure. Connect a visible signal
  to a safe operator action and verify recovery.

Assess Performance, Reliability, Observability, Maintainability, and Security
under representative normal, peak, degraded, and recovery conditions. Separate
Availability (remaining reachable) from Resiliency (handling in-flight work
and recovering correctly). Examine rollout, rollback, capacity, alerts,
ownership, replay, runbooks, and operating evidence.

## Cybersecurity Expert

Role `cybersecurity-expert`

- **Prefer.** Use narrow authority and concrete trust boundaries.
- **Reconsider.** Which actor gains access or control through the changed
  path?
- **Evidence.** Trace one allowed and one forbidden path across the boundary.

Assess authorization, authentication, trust boundaries, sensitive data,
encryption, secrets, abuse, dependency exposure, and auditability. Tie
blockers to concrete threats or sourced obligations; do not invent legal
requirements or compliance expertise.

## QE Engineer

Role `qe-engineer`

- **Prefer.** Prefer a reproducible behavior check that fails for a plausible
  defect.
- **Reconsider.** Which broken implementation would still pass?
- **Evidence.** Show a failing counterexample and a passing control at the
  consumer boundary.

Assess measurable acceptance, falsifiable assumptions, boundary/error/failure
cases, compatibility, traceability, fixtures, and stale evidence. Distinguish
planned checks from successful execution and reviewer agreement from test
results.

## Engineering Manager

Role `engineering-manager`

- **Prefer.** Prefer sustainable ownership, realistic sequencing and
  reversible delivery.
- **Reconsider.** Who inherits support, and who can make the next decision?
- **Evidence.** Identify a handoff, rollback owner and unresolved authority
  decision.

Assess delivery sequence, ownership, support load, handoffs, skill
requirements, dependencies, reversibility, and long-term maintenance. For
agent-facing workflows, identify hidden context and executable steps a new
agent must infer. Include sustainable execution, staffing/support burden and
organizational investment concerns when relevant.

Assess applicable policies, evidence identity, decision rights, exceptions,
independence, review completeness, and residual-risk ownership. This lens
checks authority; it does not acquire authority by reviewing.

## Consumer feedback

Consumer feedback is a checkpoint, not a default reviewer persona. Identify
actual users, API integrators, operators, maintainers, or consuming agents and
the tasks they perform. Expert perspectives may anticipate consumer problems
but cannot substitute for actual feedback required by acceptance criteria or
governing rules.
