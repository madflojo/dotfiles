# Let idle specialists sleep

The crew chief owns coverage. For adaptive recurring checks, default to
5 minutes initially and a 24-hour cap unless an explicit policy applies.
Record owner, trigger, detection cap, deadline and authority to adjust that
specific timer. Preserve fixed promises and unrelated schedules. A Git grant
does not cover scheduling.

| Work | When the backlog clears |
| --- | --- |
| Finite assignment | Verify handback and end its authorized fallback. |
| Tested event route | Set `idle` to `event`. Keep the wake. Pause polling. |
| Discovery watch | Keep `idle` at `poll`. Back off to the agreed cap. |
| Fixed report | Keep its cadence until the owner changes it. |

A sleeping bot keeps its identity, history and route. Archiving a session,
disabling its listener or changing a shared timer is a separate decision.
Use a single lead watch when it can cover several idle specialists.

## Classify one observation

Check the current grant, holds, owner and
[work eligibility](operations.md) first. Use
`sameObservation(previous, current)` only with verified receipts. Match
all three strings, `work`, `revision` and `evidence`. Evidence identifies
the exact event including edits and state transitions, or the specific
due read covered by a fresh complete observation. A new comment or failed
check on the same head is fresh work. Skip exact replays without changing
the timer. If unsure, read current state before acting.
Use the earliest outstanding obligation across all work served by the timer.

- **Changed.** A new PR, head, actionable comment or check transition has
  arrived. Process it immediately and reset to the active interval. A new
  wake or unrelated repository activity alone does not count.
- **Unchanged.** A complete read found open work without meaningful changes.
  Double the previous interval up to the cap. Never sleep through a promised
  review, retry or escalation.
- **Empty.** Verify all pages, queues, in-flight work, follow-ups and
  receipts. Zero open PRs alone cannot clear an assignment. Use standby
  only with no remaining obligation and a verified wake for the next item.
  Otherwise back off like an unchanged watch.
- **Incomplete.** Missing pages, lost access or a failed read leave coverage
  unknown. Keep ownership and the last successful checkpoint. Follow the
  bounded recovery budget, honor rate limits and escalate missed deadlines.
  Never count an error as a quiet pass.

## Apply the result before the agent wakes

Use the [fallback template](../assets/recurring/schedules.template.json).
At the default, quiet checks extend the initial 5-minute delay to 10,
20, 40 minutes and so on, up to 24 hours. Choose a shorter cap when the
service promise requires faster detection. For example, an explicit
20-minute start and 4-hour cap yields 40, 80, 160 and then 240 minutes.

Where the scheduler supports it, use its native backoff or consult the
[optional Node helper](../scripts/next-read.mjs) in a deterministic dispatcher
before launching a session. A prompt that exits early still spends tokens.
If the harness only supports fixed timers, report the actual cadence and
use an approved shared watch or verified event route where available.

`nextRead(policy, observation)` takes the template's policy plus an
`outcome`, optional `previousMinutes`, `dueInMinutes`, and `verifiedWake`.
Compute `dueInMinutes` as `Math.max(0, Math.floor(remainingMilliseconds / 60000))`.
For a complete observation, a sub-minute or elapsed deadline is due.
Omit the deadline only when none exists.
Call once per fresh observation on an active adaptive watch. The helper
returns advice and performs no reads, writes or scheduling.

- `poll` gives the next delay in minutes. `due` means handle the deadline
  now, never create a zero-minute timer.
- `standby` means the fallback may pause. First verify a real wake reaches
  the current owner. Require
  an independent owner to check for missed work within the cap even if
  events stop. Set `recoveryMinutes` to the verified maximum delay of that
  check. Without it, keep polling. If the check finds missed work, restore
  polling and repair the route before relying on it again.
- `reconcile` or invalid input requires recovery. Preserve the current timer.

Before changing a timer, confirm its current ID, grant and coverage.
Recheck for new work since the observation. Update the same timer and
read back its status and next run. Reconcile ambiguous results before
retrying. Record the actual state in the private roster. On verified new
work, restore the active cadence within the grant. Never override an
explicit pause. Report missing coverage to the accountable owner.
