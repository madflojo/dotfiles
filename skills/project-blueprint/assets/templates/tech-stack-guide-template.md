---
title: "Tech stack guide"
scope: "[Organization, platform, or service]"
owner: "[Maintaining team]"
status: draft
---

# Tech stack guide

## Scope

[Who this guide applies to, what kinds of work it covers, and where to find more
specific platform guidance.]

## How to choose

Start with the use case. Give each row one default. If the team has no agreed
default yet, mark it as an open decision and name an owner. List accepted
alternatives with the conditions that justify using them. Link binding rules and
their exception process. A default guides a choice. Only an applicable rule
makes it mandatory. Keep exact supported versions in the owning policy,
compatibility matrix, or platform documentation.

## Application frameworks

| Use case | Default language and framework | Why it fits | Accepted alternatives and when to use them | When to avoid the default |
| --- | --- | --- | --- | --- |
| [HTTP API, background worker, scheduled job, or other workload] | [Language and framework, or standard library] | [Workload fit, team support, and operating cost] | [Alternative and selection criteria] | [Constraint that changes the choice] |

## Datastores

| Data use case | Default datastore | Why it fits | Accepted alternatives and when to use them | When to avoid the default |
| --- | --- | --- | --- | --- |
| [Transactional records, cache, search, analytics, or other data need] | [Datastore] | [Access patterns, consistency, and recovery needs] | [Alternative and selection criteria] | [Scale, durability, or query limitation] |

## Integrations

| Interaction use case | Default protocol, mechanism, or service | Why it fits | Accepted alternatives and when to use them | When to avoid the default |
| --- | --- | --- | --- | --- |
| [Synchronous call, domain event, batch exchange, or external integration] | [Protocol, mechanism, or service] | [Latency, delivery, ordering, or interoperability needs] | [Alternative and selection criteria] | [Constraint that changes the choice] |

## Hosting

| Deployment use case | Default hosting target | Why it fits | Accepted alternatives and when to use them | When to avoid the default |
| --- | --- | --- | --- | --- |
| [Long-running service, scheduled job, static site, or other workload] | [Platform and deployment model] | [Runtime, scaling, and operational fit] | [Alternative and selection criteria] | [Constraint that changes the choice] |

## Adoption details

Add a short entry for any choice that needs setup, compatibility, or operating
guidance.

### [Technology or capability]

- **Start here** —
  [Supported template, library, or setup guide](https://example.invalid/replace-me)
- **Versions and compatibility** —
  [Authoritative source](https://example.invalid/replace-me)
- **Operating responsibilities** — [Who handles upgrades, monitoring, backups,
  or recovery]
- **Rules and exceptions** —
  [Applicable standard, exception process, or decision record](https://example.invalid/replace-me)
- **Existing deployments** — [Whether the guidance applies to new work, existing
  systems, or both]
- **Example** —
  [Reference implementation or CALM model](https://example.invalid/replace-me)

## Review

[Who maintains the guide and what triggers reconsideration, such as support
ending, operating cost changing, or a recurring exception.]
