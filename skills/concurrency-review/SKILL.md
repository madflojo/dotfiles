---
name: concurrency-review
description: Use when implementing or reviewing concurrent writers, stale completion, callbacks, cancellation, lock ordering, reentrancy or async cleanup. Skip sequential changes without shared state.
license: Apache-2.0
---

# Concurrency review

Name the owner of each resource and the point at which callers can see it.
Trace two overlapping operations through success, failure and abandonment.
Mark where callbacks or cancellation can reenter before the next statement.

- Start A, detach it and start B for the same key. Run two schedules.
  First complete B, then resolve A. If results are cached, verify B's
  value survives. In a fresh run reject A while B is pending. Verify a
  third caller joins B without starting another operation. Check that A's
  original callers receive their promised outcome in both runs.
- Cancel one waiter and then the last one. Check notification, listener
  removal and resource retirement independently. Test pre-cancellation,
  synchronous failure and cancellation during startup where supported.
  If other code shares the signal, can an earlier listener suppress delivery?
  Exercise that ordering and use the runtime's protected notification API
  where available. Verify both caller rejection and underlying cleanup.
- Trace callbacks under locks, including a waiting writer. A second read
  lock can block. Check lock order and existing errors before simplifying.

Example: deleting by key in every completion handler can erase a replacement.
Compare the current owner with the completing operation before removing it.
Retire shared state before invoking callbacks that may start new work.

Use a barrier or controlled promise, a bounded wait and observable assertions.
A stress test complements a forced ordering. Report the failing sequence,
affected caller, smallest correction and what remains untested.
