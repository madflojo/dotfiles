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

Assess the user problem, outcomes, success measures, scope, adoption,
opportunity cost, and current-state option. Challenge solutions disconnected
from value and identify decisions needing product authority. Include business
stakeholder clarity, investment, staffing and opportunity cost where material.

## Business Architect

Assess business capabilities, process, ownership, incentives, organizational
boundaries, continuity, and fallback cost. Identify obligations and the
sources and owners needed to establish them.

## Staff Engineer

Assess cross-system coherence, durable standards, long-term evolution,
organizational tradeoffs, reuse and technical direction. Challenge alignment
with requirements and principles, cost of reversal and cross-team
consequences. Work with System Architect on architectural choices without
collapsing their separate strategic and concrete-design responsibilities into
one seat.

## System Architect

Assess concrete system boundaries, components, responsibilities, dependencies,
data flows, trust boundaries, contracts, failure isolation and deployment.
Trace design choices to requirements and operating consequences. Distinguish
logical architecture, deployment placement and implementation instructions.
Identify missing interactions, state transitions and evidence an implementer
would otherwise have to invent. This is distinct from Staff Engineer's broader
cross-system direction and long-term tradeoff focus.

## Jr. Engineer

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

Assess day-to-day business processes, manual workload, handoffs, support
burden, controls, reconciliation, ownership, continuity and process recovery.
Walk the normal and exceptional tasks actual business operators perform.
Distinguish this process-execution concern from Business Architect's
capability/organization boundaries and SRE's technical operating concerns.
Identify actual owners and required process evidence without appointing the
reviewer as that owner.

## Sr. Engineer

Assess feasibility, correctness, invariants, error behavior, compatibility,
dependencies, migration, diagnostics, testability, and maintainability.
Identify underspecified contracts an implementer would have to invent. Include
newcomer prerequisites and hidden onboarding context. Preserve meaningful
assertions and observable failure coverage when simplifying tests.

## API Engineer

Assess resource and operation semantics, schema consistency,
authentication/authorization contracts, error models, idempotency, pagination,
versioning, compatibility, and developer experience. Walk representative
client tasks and failure/retry paths. Treat consumer feedback as separate
evidence, not as something this lens can manufacture.

## UX Designer

Assess task flows, information hierarchy, discoverability, accessibility,
interaction consistency, loading/empty/error/recovery states, and user
control. Check prototypes against intended tasks and audiences. Distinguish
expert inspection from observed usability and accessibility testing.

## Technical Writer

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

Assess Performance, Reliability, Observability, Maintainability, and Security
under representative normal, peak, degraded, and recovery conditions. Separate
Availability (remaining reachable) from Resiliency (handling in-flight work
and recovering correctly). Examine rollout, rollback, capacity, alerts,
ownership, replay, runbooks, and operating evidence.

## Cybersecurity Expert

Assess authorization, authentication, trust boundaries, sensitive data,
encryption, secrets, abuse, dependency exposure, and auditability. Tie
blockers to concrete threats or sourced obligations; do not invent legal
requirements or compliance expertise.

## QE Engineer

Assess measurable acceptance, falsifiable assumptions, boundary/error/failure
cases, compatibility, traceability, fixtures, and stale evidence. Distinguish
planned checks from successful execution and reviewer agreement from test
results.

## Engineering Manager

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
