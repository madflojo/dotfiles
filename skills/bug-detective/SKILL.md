---
name: bug-detective
description: Debug an unexplained failure, flaky test or performance regression. Isolate the root cause before proposing a fix. Skip known repairs and routine coverage additions.
license: Apache-2.0
---

# Bug detective

Start with one failed promise. Record the revision, input, environment,
expected result and actual result. Preserve evidence before restarting or
retrying. Redact private data. For analysis only, report the diagnosis
and proposed test without editing the target.

1. Reproduce in isolation. Keep a nearby case that works. For intermittent
   failures, control event order, time or resource limits. If reproduction
   fails, report the uncertainty and the next discriminating observation.
2. Follow the same request across boundaries. Find the last correct value
   and first wrong value. Compare configuration, inputs and state there.
   A stack trace identifies where execution stopped, which can be much
   later than the first mistake.
3. Predict what would differ between two plausible causes. Change one
   variable and try to disprove the leading explanation. If repeated fixes
   fail the same check, revisit the assumption they share.
4. For an authorized fix, make a regression test fail for that reason.
   Repair the responsible boundary. Rerun the failure, control and affected
   checks. Remove temporary instrumentation and report residual uncertainty.

For example, an export drops row 101. Compare page two at the service
boundary and in the exported file. If the service returned the row, replay
that exact response locally. A missing row in the file now points to the
consumer. Increasing the page size would only move the failure.
