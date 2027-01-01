# How much should we build?

## Contents

- [Follow the consumer](#follow-the-consumer)
- [Put a boundary where it helps](#put-a-boundary-where-it-helps)
- [Prefer a familiar tool when it fits](#prefer-a-familiar-tool-when-it-fits)
- [Test the deciding difference](#test-the-deciding-difference)
- [Add a capability only when the outcome requires it](#add-a-capability-only-when-the-outcome-requires-it)
- [Decide whether to add a control](#decide-whether-to-add-a-control)
- [Keep independent evidence through final use](#keep-independent-evidence-through-final-use)
- [Make the migration easier to follow](#make-the-migration-easier-to-follow)

## Follow the consumer

Suppose a registration form needs an email address. A general validator for
email, phone numbers and postal addresses gives you three policies to own.
Start with the project’s email check. Share it with login if both must
accept the same addresses. Two similar lines alone rarely justify a package.

A valid format tells you little about whether a message arrives. If account
activation requires proof of access, use the existing verification flow.
Keep delivery and retries with the sender. A validator should not send mail.
A shared validation library becomes useful when several consumers need the
same evolving rules and a team can maintain compatibility.

## Put a boundary where it helps

A discount calculation looks up a customer tier in a key-value store.
A test that needs a live cluster to check an expired tier is expensive
and hard to reproduce. Give the calculation a small lookup interface that
returns the tier, a missing result or an error. Test all three without a
cluster. Keep an integration test for the real adapter. One production
implementation is enough.

A generic repository, factory and plugin system would make it harder to
see which failures affect the price. If the caller already has the tier,
pass the value directly. For an evolving platform with an approved storage
migration, keep the boundary stable while the adapter changes.

## Prefer a familiar tool when it fits

Start with what the team already has and knows how to support. If it
meets the requirement, compare the time a faster tool would save across
expected runs with the work to switch and support it.

A team already runs Python jobs. Someone proposes rewriting a reconciliation
job in Go because the nightly run is slow. First find out when the results
are needed, how large a normal batch is and where the time goes.

If the job waits on remote reads, try the supported bulk operation. Compare
elapsed time, errors and memory on typical and peak inputs. A new language
adds build, patching and support work. If processing dominates and the
current stack cannot meet the deadline, benchmark the expensive step in Go.
Show the owner the measured gain and who would support both stacks before
asking for a decision. Without a representative run, label the gain unknown.

For a one-day proof, use a small input to check the calculation and flag
what remains unmeasured. A missing production target need not stop that
experiment. Keep disposable code away from the production path.

A package in a shared image appears to have one consumer. Before moving
it, inspect when it was introduced and why. Inventory the images that
inherit it, including scripts and entrypoints that might use the package
without declaring it. Build and test the affected images with the new
placement in isolation. Check the real startup or job paths. Treat a
dependent image you cannot exercise as a verification gap.

## Test the deciding difference

A report exporter writes to a slow destination. Would a streaming encoder
reduce peak memory without changing what happens after a failed write?
First trace the caller. If it must return one complete string and that
string alone exceeds the budget, skip the encoder trial. Meeting the
budget requires changing the contract. If the string fits, removing
intermediate buffers might still bring peak memory under the limit.

When the result could change the choice, try both encoders in isolation
with the same rows, sink and memory limit. Compare output, peak memory
and elapsed time. Fail the sink at the same byte offset in both runs.
Check what the consumer can see and how much cleanup each implementation
needs. A faster encoder that exposes a partial report fails an
all-or-nothing contract.

If only small inputs are available, record what passed and leave peak
memory unresolved. Say which measurement would change the choice. Remove
only the temporary files you created. Implement the chosen design separately
with the project’s normal review and tests.

## Add a capability only when the outcome requires it

Name the outcome the current design cannot deliver. If it already meets
the requirement, leave it alone. When a credible failure would break a
required guarantee, address it before it happens.

A read-through cache might speed up product browsing. It can still leave a
cold instance useless during an outage. If the goal is lower latency, check
hit rates and the load on the source when entries expire. Skip the cache
if the original path already has enough headroom.

If browsing must survive an outage, ask how stale a price may be. Consider
a local snapshot with an age limit, a refresh owner and a recovery test.
Checkout may still require an authoritative price. Account for the work
to rebuild the snapshot and alert on stale data. Reject a fallback that
violates the price guarantee even if it is faster.

## Decide whether to add a control

Trace one legitimate request with the actual tools and permissions before
making a control mandatory. A storage API may expose a version on reads
without allowing conditional deletes. An audit can detect the wrong
deletion after the fact. If prevention is required, use a conditional
operation or pause the affected deletion while retaining other work.

An optional metrics exporter can exhaust memory. If a restart safely
resumes a batch, a runtime switch may cost more to support than it saves.
If a restart drops active sessions, disabling just the exporter could
keep customers connected. Compare the time to recover with each option.
Ask the user to approve the switch and its ongoing testing and support
costs before adding it. Keep essential audit records intact either way.

## Keep independent evidence through final use

A backup dashboard can compare completed jobs with the independent backup
plan. Deriving both lists from job history hides a skipped job. Test by
omitting one expected job from the results.

A successful restore drill applies to the snapshot tested. If a backup
can be replaced under the same name, use an immutable identifier and
check it when the team actually selects the backup. A record of an earlier
check can support that choice only if it identifies the same material.

## Make the migration easier to follow

Imagine a new client library that handles pagination. If the quick start
still copies the old loop, every new integration may inherit that loop.
Update the default example and provide a small working migration path.
Test a second page and a failed request. Preserve supported callers.

A compatibility adapter can earn its keep when customers move at different
times. Treat it as permanent when estimating support and testing costs.
If everyone can switch together, weigh a single cutover instead. When new
writes change the data format, check that the old reader can still recover
those records before promising rollback.
