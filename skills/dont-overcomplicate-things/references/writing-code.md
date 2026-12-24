# Writing and testing code

## Keep a decision easy to follow

Use names that tell the reader which units a value uses, who owns it and
when it expires. Keep a check near the operation that relies on it. If zero
means the last item was processed and an absent counter means the job is
inactive, check for zero just before clearing the counter.

Extract a helper when its name and contract explain enough to understand
the call. Keep a short sequence together if readers would have to follow
mutable state through several helpers to see why it works.

Suppose a service is retiring one of two message formats. Keep each format’s
setup and expectations easy to delete. Share the transport fixture if both
formats use it the same way. For several errors from one database operation
with the same setup and checks, a table can make the differences easier to
see. Ask what else would have to change to remove one case.

## Preserve what callers can distinguish

Trace an input through the decision and back to the caller. Which results
lead to different actions? A cache miss allows a search of older storage.
A deletion marker must stop that search or an old record could reappear.
Preserve the distinction inside the lookup. The public API can report
“absent” for either outcome once the search is complete.

Check cleanup and error precedence too. If a copy fails and closing the
writer also fails, preserve the copy failure. If only the close fails and
the write may be incomplete, report that failure. Follow the API’s policy
for reporting multiple errors and release each acquired resource.

Handle invalid external input safely. If an internal assumption appears to
be broken, check how that state could arise before adding a fallback. Choose
recovery, reporting or an assertion according to the system’s obligations.

## Revisit old assumptions

When the design changes, look for branches, timers, parameters and checks
that no longer serve a purpose. For each guarantee that still matters,
identify what provides it now. An assertion repeating the condition just
tested may add little. Checking a record when writing it and again when
reading it can catch corruption between those operations.

Check that a familiar tool accepts the right inputs on supported platforms.
A language’s integer parser might accept digit separators that a wire
protocol forbids. Check for a strict mode first. If a dedicated parser is
necessary, explain the difference beside the code so the next maintainer
knows why it exists. Test valid syntax, forbidden separators and overflow.
Preserve the errors callers rely on.

## Check that a test can catch the mistake

Choose the smallest stable boundary where the test can reach the decision
and observe its effect. If a defect escaped, look for a missing input,
action, ordering or observation. A generator that never deletes a record
cannot expose a stale lookup after deletion. More runs will not help.

Suppose deleting a scheduled task should let a running callback finish
without scheduling another run. An empty registry alone would miss a timer
that the scheduler rearms after the callback returns.

1. Hold the callback at a known point, delete the task and release it.
   Ensure cleanup releases waiting work even if the test fails.
2. Wait for evidence that the scheduler processed completion and made its
   rescheduling decision. The callback returning alone is too early.
3. Exercise the next eligible interval with existing clock controls when
   available. Wait until the scheduler has processed all work due in that
   interval. Assert that the deleted task did not run again. A second live
   task can confirm the scheduler still runs. Send worker failures to the
   test owner while the test is active.

A timeout can bound a hung test. It cannot prove an operation happened.
Reuse existing coverage when it already distinguishes the outcomes. A
small boundary for controlling time may be worthwhile if the order would
otherwise be unreliable. Avoid exposing internal state through a new public
API just to inspect it.

For a complex algorithm, consider comparing results with a simple reference
implementation in tests. Check that the two paths do not share the likely
mistake. A few hand-checked examples may be enough for a simple calculation.
