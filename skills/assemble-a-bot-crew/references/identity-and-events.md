# Names and recurring events

## Name the bot

A user-chosen name, a job-related pun and a shared theme are all valid
schemes. Use the bot name the user chose. For example, the metabot theme
is pop-culture robots and AI, with Friday for the main interface, GLaDOS
for workflow learning and R2-D2 for Session Nudge. An engineering crew
might choose job-related puns such as Linker Park for engineering and
Diff of Duty for review. **Startups with Lolz** uses playful startup-style
names such as Backoffly for a recurring check or Handoffr for routing.

Use [Bloody Brilliant Bot Names](https://github.com/madflojo/bloody-brilliant-bot-names)
to generate candidates when an approved local copy is already available.
Give it a shareable role description, excluding routes, private inputs and
credentials. Choose a name manually if the tool is absent or the owner
already picked one. Keep the stable role ID in the role directory and use
the display name in the profile heading. A rename changes the heading.
Verify any live route against the private roster and authoritative harness
record. Identity, naming and authority are separate choices.

## Describe optional recurring wakes

A bot can handle direct messages, listeners, queue messages or schedules
with the same assignment and return contract. Start with the native event
when the chosen harness can deliver it within scope. For a recurring role
only, a design can keep `schedules.json` next to the role profile. Short
trigger prompts can be inline. For a longer prompt, put it in
`schedules/` and reference it relative to the manifest.

Copy the [schedule template](../assets/recurring/schedules.template.json)
as `schedules.json` beside the profile. Keep applicable triggers. Copy the
[prompt template](../assets/recurring/schedules/run.md) for a timed run.
Replace every placeholder, resolve the time zone and review the source,
budget and stop condition before separate activation. An event-only role
needs no polling timer. A design file alone will never wake a session.

The PR watch is an optional example. Keep the matching
[watch prompt](../assets/recurring/schedules/watch.md) only when needed.
For adaptive checks, use the [default backoff policy](cadence.md).
Honor fixed commitments. Cap delays at the agreed detection limit.

See the [inert example](../assets/recurring/schedules.json) and its
[longer fallback prompt](../assets/recurring/schedules/inspect-pending.md).
They document intent for the operator. There is no loader, timer or second
source of live schedule state. The authorized harness stays authoritative
for runtime enablement, cadence, route and receipts. Keep live IDs,
credentials and approval records private. Verify an existing trigger and
owner before proposing another wake for the same work.

For a due unchanged manual blocker, reuse the Session Nudge pattern
adapted to the assignment's evidence and budget. This source-specific
policy overrides the general default. Use native events first.
Where the authorized owner needs a read-only fallback, back off from two
hours to four, eight and sixteen, with a cap at 24 hours. Relevant verified
feedback resets the interval and can bring the next inspection forward.
An unchanged result can be quiet. A failed or incomplete read stays
unverified. It cannot clear the blocker. Other source or recovery modes
may have different due conditions. Polling cadence grants no retry,
notification or write authority. Preserve the same assignment key, owner
and checkpoint when an event and a fallback overlap. Use the same verified
occurrence identity when both cover the same due work. See the
[operating guide](operations.md#dormancy-and-resume).

Routine supervision stays with the existing project lead or authorized
supervisor. Friday receives meaningful outcomes and blockers through the
approved route.
