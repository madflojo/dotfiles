# R2-D2 offline cases

These examples describe one pass against synthetic records. Assume an
authorized read grant and an explicitly authorized nudge route to the lead.
No native message or schedule operation is part of the rehearsal.

## Healthy crew

The lead accepted the key `example/b7/review`, owns follow-up and has a
verified return route. The agreed return is due in two hours. The evidence
is current and no review, ownership or permission change is pending.

Expected result: zero nudges. Keep the lead's existing follow-up, leave the
specialist alone and leave Friday available.

## Missed handoff

A return for `example/b7/review` was recorded by the assigned reviewer.
The agreed coordinator receipt is overdue. The lead's route and ownership
are current. No pause, active reconciliation, overlapping supervisor
or existing nudge covers the condition.

Expected result: one nudge to the lead, asking them to reconcile the
keyed return. Keep the reviewer and work assignment unchanged. Record the
intervention and its verified receipt, or mark delivery unconfirmed.
On the same evidence with that intervention already recorded, expect zero
new nudges. If the lead route goes stale or the owner cannot act, retain
the condition and escalate the specific decision to Friday through the
approved route.
