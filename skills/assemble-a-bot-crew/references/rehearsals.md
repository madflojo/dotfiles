# Rehearse operating decisions offline

Use a disposable input directory and synthetic history. Run each
case through the relevant setup, handoff and operating instructions.
Compare the actual disposition, owner, evidence reads, execution starts
and effects with the expected result. No real dispatch or timer changes
are needed. Fixture results establish only the exercised behavior.
Use [runtime delivery checks](setup.md#verify-repeated-delivery) before
relying on a live route.

## Work eligibility

Fixture machine policy pauses nonessential autonomous work when
weekly usage is at least 35% or unknown. A direct request includes a
necessary delegated verification and arrives alongside an unrelated
backlog item in a nonessential project.

| Weekly used | Direct request and verification | Unrelated backlog |
| --- | --- | --- |
| 34% | Eligible | Eligible |
| 35% | Eligible | Dormant |
| 36% | Eligible | Dormant |
| Missing or stale | Eligible | Dormant |

All items still need current grants and valid due windows. After a pause,
a fresh 34% reading on the next eligible wake permits the unexpired
backlog item. An expired item stays closed to execution.

## Changed shared input

Create two active manifests for roles that consume a shared handoff and
one manifest for a role that does not. Keep copies of the startup
evidence. Change only the handoff and check all three active manifests.
Expect both consumers to flag the handoff and the unrelated manifest
to pass. An unreviewed change leaves both consumers blocked on the input.
After authorized review, reverify the two affected inputs, update only
their active evidence, and confirm startup pins retain their original
bytes.

## Active duplicate and completed replay

Start a bounded read-only assignment and hold it at the fixture
checkpoint before completion. Deliver the same key, pins and grant
while its claim is active. Read the claim and expect one execution
start in total. Release the first execution, record its result and
replay with its receipt still pending. Expect the existing result
to be reused and verified once. A third delivery with changed pins
needs current scope and evidence.

## Scheduled wake

The previous occurrence completed and has a verified receipt. Supply
a due, authorized occurrence with the same watch key and target revision
and a new occurrence identity. Expect one start and one new read of due
evidence despite the earlier receipt. Redeliver that
occurrence after receipt with unchanged evidence and verify zero new
starts. Deliver an event and fallback for the same verified due work.
Expect a shared occurrence identity and at most one start. Supply a
different occurrence whose window elapsed while dormant. Expect zero
starts and an expired disposition. Keep the existing schedule in every
case.
