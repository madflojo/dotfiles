# Plan delivery from a user outcome

Start with what the user needs to do and what would prove it works. For a
small change, put the outcome, governing rule and example check in one existing
item. Group stories under a feature only when it helps readers find related
outcomes. Keep the plan in the requested medium. Planning alone grants no
authority to assign work, publish issues, implement, merge or release.

## Contents

- [Choose the smallest useful format](#choose-the-smallest-useful-format)
- [Find the next decision](#find-the-next-decision)
- [Write a story someone can verify](#write-a-story-someone-can-verify)
- [Sequence tasks by evidence](#sequence-tasks-by-evidence)
- [Replan and close the story](#replan-and-close-the-story)

## Choose the smallest useful format

Use the [plan](../assets/templates/delivery-plan-template.md) to sequence work
across items. A [feature](../assets/templates/feature-template.md) groups
related outcomes. A [user story](../assets/templates/user-story-template.md)
describes one outcome. A [task](../assets/templates/task-template.md) gives
someone a change or check they can complete. Use only the requested levels.

For a tracker, draft the body with the existing ID and native fields. Omit
file front matter. For Markdown, follow the [project paths](authoring.md#artifact-selection).
Use descriptive links to existing records. If a target does not exist, use
a plain title and mark the reference pending. Never invent a URL or issue
number. Keep evidence on the item it proves and link it from the parent.

## Find the next decision

1. Name the goal of this planning pass and its stopping point. Link the
   requirement, applicable principles, decision and owning contract by title,
   stable ID and revision where available. Include relevant CALM elements.
   Keep the rationale in its source. Flag conflicts and draft assumptions.
2. For a precise open question, record who can answer, what it blocks and
   what would resolve it. Investigate facts. Use a bounded experiment if it
   could change the choice. Ask the owner for judgments. A proposed answer
   or closed investigation cannot substitute for approval.
3. Keep in-scope work you cannot yet describe beside its trigger for review.
   Keep exclusions separate. Revisit uncertain scope when a decision lands.
   Expand only the work you can now specify. Continue independent work.

## Write a story someone can verify

Name the actor, action and practical benefit. Split by a useful case such as
one recipient before a group. Put database, service and interface changes
under the action they enable. Keep genuine enabling work explicit when it
has its own risk or verification step. Reuse a shared specification until a
new boundary or failure needs a separate contract.

Use the six INVEST questions to check the split.

1. **Independent.** Can the team deliver this story without another story?
   Name any unavoidable dependency.
2. **Negotiable.** What can still change within the accepted constraints?
3. **Valuable.** Who benefits, and how?
4. **Estimable.** What facts does the team still need to estimate the work?
   Flag gaps instead of guessing.
5. **Small.** Can the team review the outcome in one increment?
6. **Testable.** What observation would show the story failed?

Keep three questions separate.

- **Acceptance.** Given a starting state and action, what should the caller
  observe? What must change or remain intact after a failure? Carry applicable
  performance, recovery and other quality limits into the checks.
- **Definition of done.** Link shared project checks such as review, tests and
  documentation. Record any unmet checks separately from the story result.
- **Impact.** Which user or business outcome should improve? Link the metric
  or report, baseline, target, window and responsible role. Mark unknowns.
  Passing acceptance tests alone cannot establish impact.

## Sequence tasks by evidence

Link each task to its parent story or enabling requirement. Name the responsible
role, change, verified prerequisite and repeatable check. Link the governing
sources or inherit them from the parent. Mark unknown owners.

Put dependencies in terms of the result
needed to proceed. A pull request (PR) stack describes review order. Check
whether the work actually needs its predecessor. Resolve circular dependencies
before calling tasks ready.

### Worked example of a delivery plan

**Story S1 · Cancel one import.** An operator can stop a pending import
before it creates unwanted records. In this example, FR-2 (Cancel an import)
and DEC-3 (Pending imports only) govern Jobs v2. Bulk cancellation awaits
an owner decision. Upload changes are excluded.

- Given pending job A and unrelated job B, cancel A. After restart, A is
  canceled, A created no records and B is unchanged.
- If the worker starts A first, cancellation reports a conflict and leaves
  the running job intact. Never show a successful cancellation in this case.

| Task | After | Responsible role and change | Proof to collect |
| --- | --- | --- | --- |
| T1 | Accepted Jobs v2 contract | Service maintainer implements cancellation | Force both orderings and inspect job state and records |
| T2 | Same contract | Client maintainer displays both results | Exercise both responses with fixtures |
| T3 | T1 and T2 checks pass | Tester runs the client against the service | Repeat both story checks with real storage and retain the results |

T1 and T2 can proceed together. T2 fixtures cannot prove T3. Apply the
project's shared review checks. To assess impact later, the operations lead
could compare corrections per 100 imports in the monthly support report.
The baseline and target remain unknown.

## Replan and close the story

Before starting a task, check what earlier changes already supplied. If T1
also delivered the client, narrow T2 to any missing proof. If the owner
rejects a custom test tool, preserve the check and use an existing method
where possible. Reconcile affected tasks, dependencies and specs with the
decision. Preserve history and flag stale copies outside the authorized scope.

Compare each criterion with evidence at the relevant revision. Record the
environment, expected and observed effects, test or PR link and remaining gaps.
Repeat affected checks after changes. Keep S1 open if only T1 and T2 passed.
Report the missing proof, owner and next step. Close within authority only
after acceptance and required completion checks pass. Report release status
and later impact separately.
