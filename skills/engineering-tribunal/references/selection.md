# Selection, RACI, and consumer feedback

## Use RACI to find affected interests

RACI identifies who is Responsible for preparing/applying work, Accountable
for its decision, Consulted for expertise or affected interests, and Informed
of its outcome. Record actual people, teams, or established authorities where
known; leave unknown assignments explicit. A reviewer persona is not a real
organizational owner.

Start with the decision and risks, map affected owners, then choose reviewers
who can assess the relevant consultation concerns. An Informed party may still
reveal an important downstream impact. RACI is a selection aid, not a vote,
quorum, or delegation of authority. A named A must have applicable authority;
their assent cannot waive another authority's hard constraint. If ownership is
divided, split the decision or identify the separate decisions and approvals.

## Illustrative RACI

Replace these example roles with the project's actual owners. The C column
suggests lenses; it does not require every listed lens in every review.

| Work | R | A | C | I |
| --- | --- | --- | --- | --- |
| Scope | Product team | Product owner | Business/Engineering | Delivery |
| Architecture | Tech lead | Architecture owner | Eng/SRE/Security | Teams |
| API | API team | Contract owner | API/clients/Testing | Support |
| User flow | Design team | Product owner | UX/Copy/users/Eng | Support |
| Migration | Owning team | Data/service owner | Eng/SRE/clients | Operators |
| Readiness | Delivery lead | Release authority | Testing/SRE/owners | Teams |
| Standard/skill | Maintainer | Artifact owner | Eng/Governance/users | Teams |

R means Responsible; A Accountable; C Consulted; I Informed. Consultation
labels suggest concerns to cover with actual owners and qualified lenses, not
automatic appointments or permission. Replace every example with actual
project ownership. C-column shorthand denotes consultation concerns/parties;
it is not a dispatch title. Use the catalog to normalize role assignments
before dispatch.

## Turn consultation needs into a roster

Read [routing](routing.md) for work defaults, depth, mixed work and additive
specialists. Map each material risk and mandatory consultation to qualified
[catalog roles](perspectives.md). Keep default roles and specialist additions
separate; record each addition's trigger. Specialists do not replace defaults.
Required human/stakeholder review stays required even when an agent covers the
corresponding analytical concern. RACI identifies real owners; it does not
name agent personas or grant authority.

## Validate before dispatch

Record this compact roster in the brief; use the same fields for full packets:

- Work type(s), purpose/depth, review question, target and next checkpoint.
- Selected default title/ID pairs; focused exception and rationale if applicable.
- Additive specialist title/ID pairs with concrete triggers; already-covered
  specialist obligations and any unavailable coverage.
- Per instance: unique execution identity, canonical title and role ID, task
  focus, default/addition status, context/qualification basis and conflicts.

Before dispatch, check every title/ID against the closed catalog and normalize
only listed legacy aliases. Unknown or ambiguous names invalidate the roster;
resolve them from the actual concern or report unavailable coverage. Never
manufacture a biography, role, credential or unrelated third seat. A new
catalog role requires a maintained catalog change rather than per-review
invention.

Verify every selected default remains, triggered specialists are present, no
instance is counted twice, depth meets the governing minimum, and every seat
has a relevant task. If a specialist is already in the default group, record
its focus without duplicating the role merely for the label. Independent
instances of the same role need distinct material concerns and identities. If
checks fail, correct the roster before dispatch or keep the checkpoint
pending. A domain focus cannot hide an extra persona or missing expertise.

## Consumer feedback checkpoint

UI work requires an explicit feedback checkpoint with actual intended users,
including engineers or non-engineers as the audience warrants. Record who,
which representative tasks, when, and what acceptance claims depend on the
observations. Missing participants or observations leave usability claims
pending; expert exploration can proceed with declared limits. A Jr. Engineer
agent inspection is not real-reader participation or user feedback.

Treat consumers as evidence providers at a defined checkpoint, not automatic
board members. Consumers can still hold decision authority or require
consultation under the project's rules.

Before freeze, incorporate available feedback and mark unsupported audience
assumptions. After the initial expert recommendation, obtain targeted feedback
before making a claim whose acceptance depends on it. For high-risk
assumptions, obtain feedback earlier rather than waiting for a finished
design.

Record:

- Intended consumer population and representative task, including accessibility
  or integration needs.
- Artifact/revision evaluated, method, acceptance criteria, participant or
  execution identity, and observations.
- Checkpoint owner, due event, feedback status (planned, collected, missing, or
  not required with rationale), and the claims it supports.
- Changes, follow-up, and the effect of absent or adverse feedback on readiness.

Examples: observe intended users completing a prototype task; have an
integrator exercise API error/retry examples; ask an operator to walk
recovery; have a fresh agent execute a skill against a controlled fixture.

Do not contact people, transmit artifacts, or operate live systems without
applicable authorization. When access is unavailable, report the missing
evidence and proceed only with independent work. Simulated human reactions are
hypotheses. Actual agent execution is feedback for agent consumers only.
Material feedback changes reopen affected review and evidence; a revised
recommendation is not automatically covered by an old approval.
