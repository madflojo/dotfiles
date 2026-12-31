# Ownership, effects and resource budgets

## State and lifetime

At a boundary, establish who owns each mutable value or resource, whether
the recipient may mutate or retain it, and when borrowed access ends. A view
is enough for work that finishes while its backing data is valid. Copy at
the boundary when independent lifetimes or snapshots require it. Check
nested mutable values and copies hidden by convenience APIs.

Queuing a view of a buffer that the reader reuses can publish the next
record under the current record's ID. An owned snapshot at enqueue makes
the lifetime explicit. A synchronous filter can borrow the view.

## Effects and partial failure

Keep file, network, clock and randomness access at the smallest useful
boundary. In tests, use a fixed clock or a seeded generator when the outcome
depends on time or chance. Keep the production provider at the real entry
point. Pass the narrow operation or sampled value the logic needs.

After each acquisition, identify cleanup on success and on every later
failure. Register cleanup where ownership begins. Defer publication until
prerequisites succeed. If cleanup also fails, preserve the original cause
and report the cleanup problem according to the caller's contract. Test a
failure after some work has already succeeded. Stop the old cleanup once
ownership transfers. Otherwise a scoped close can invalidate a returned handle.

An importer that reserves a slot and then fails to open a source must
release its slot. An importer that only borrows a reader must leave it open.
Make a release failure observable when it leaves the slot occupied.

Writing a record and its secondary index in separate commits can leave
one visible without the other. Use the existing transaction boundary for
both. For a local file replacement, finish staging before publishing the
new path. Clean up the staging file on failure and leave the old file
readable until replacement.

Keep missing data, invalid data and unavailable dependencies distinct when
they lead to different actions. A catch-all returning an empty list can
turn an outage into a deletion decision.

## Contracts and cost

Derive facts from their owner. If two values must always agree, compute
them from shared state or maintain them together at the owning boundary.
A snapshot is useful when it records what was true at a particular time.

Export only the operations callers need. Name values for their meaning,
units and state, such as deadline_ms or remaining_attempts. Use verbs that
expose ownership changes. For example, take_next signals removal and
peek_next signals a read. Follow local naming conventions.

## Resource budgets

When cost matters, name a workload and its budget before tuning. Count
allocations, copies and operations where they constrain the consumer.
Copying all records on each poll can make total work grow with both
collection size and poll frequency. Measure the real caller at representative
load. Keep a needed copy if removing it would break correctness. Use a
regression check for an important budget the runner can measure reliably.
