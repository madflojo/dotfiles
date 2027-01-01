# Choose role capabilities

Select the minimum for each activity. The manifests reference dotfiles
packages by slug. A capability being installed does not give a bot that
capability or authority to act.

<!-- markdownlint-disable MD013 -->

| Role | Required shared skills | On demand | Commands and scripts |
| --- | --- | --- | --- |
| Custom | None by default | Add for the actual task | Existing target tool first. Add a role-owned script for a repeatable contract |
| Lead | `many-hands`, `work-follow-up` | `project-blueprint`, `once-bitten` | Authorized session lookup and readback. Reuse the harness for routing |
| Engineering | `behavioral-testing` | `project-blueprint`, `bug-detective`, `work-follow-up` | Project build and test runner |
| Independent review | `review-this` | `engineering-tribunal` at the applicable review gate, `behavioral-testing` | Pinned diff, existing tests and disposable reproduction |
| Research | None by default | `learn-this-project`, `validate-with-code` | Approved primary sources and project-native evidence commands |
| CI and code health | None by default | `bug-detective`, `behavioral-testing`, `work-follow-up` | Native CI and job logs, target runner |
| Dependencies | None by default | `review-this`, `work-follow-up` | Native dependency notifications, diff, lockfile and registry metadata |
| Friday | None by default | `assemble-a-bot-crew`, `many-hands`, `once-bitten`, `work-follow-up`, `say-it-plainly`, `learn-this-project`, `engineering-decision` | Authorized lead lookup, handoff and readback |
| GLaDOS | `session-analyzer`, `should-i-script-it`, `validate-with-code` | `once-bitten`, `behavioral-testing`, `engineering-decision`, `learn-this-project` | Target benchmark or test runner, approved evidence and fixtures |
| R2-D2 | `work-follow-up` | `once-bitten` | Session Nudge procedure and approved readback. Nudge only the accountable lead or solo owner |

<!-- markdownlint-enable MD013 -->

An on-demand entry controls setup. When project policy requires a review,
the skill and independent coverage still have to be available before that
checkpoint.

## Reuse first

- Many Hands is the coordination workflow. Work Follow-up owns the bounded
  follow-up pass for explicitly assigned work. They cover separate jobs.
  Native session tooling provides lifecycle and readback when available.
- Review This and Engineering Tribunal handle different review decisions.
  Behavioral Testing and Validate with Code supply check design and
  experiment discipline. Project build, test and benchmark commands execute
  the actual workload.
- Learn This Project can inventory an unfamiliar repository using its
  existing landmark helper. The repo baseline skill can create an ignored
  workspace when separately requested. Neither belongs in the default crew.
- CI health hunting is available in some installations and belongs to a
  separately assigned Hunter activity. A narrow CI read is smaller. A
  configured GitHub Dependabot job can already discover dependency updates.
  Maintainer Factory's Dependabot and sweep skills depend on Factory policy
  and origin checks. Use them there under current authority. The base crew
  requires neither capability.

## Script deterministic work only

The package checker is justified by repeated manifest resolution, missing
dependencies and accidental cross-role lookups. It can verify local paths.
The harness and operator have to establish actual route identity, grants
and delivery. No per-role scripts are required by the templates.

Keep scope, acceptance criteria, evidence significance, design choice,
review independence and approval with the appropriate agent or person. A
custom bot can add a helper after two repeated examples or one costly
reproducible failure, with pinned input, a checkable output and a safe failure
case. GLaDOS can compare that helper with the existing workflow.

A portable lifecycle adapter and arbitrary event broker are unnecessary for
the base kit. Effective availability of isolated skill discovery, narrow
messaging, verified acknowledgment and scoped credentials varies by harness.
A missing capability remains a blocker for the affected action. Read verified
history or use an offline fixture when a live route is unavailable.
