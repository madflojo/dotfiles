# Scheduled assignment template

- Inputs and authority: `<owner, approved sources and scope>`
- Due condition: `<window, time zone and last completed checkpoint>`
- Action: `<bounded work, cost ceiling and exclusions>`
- Recovery: `<assignment key, occurrence identity, result and retry budget>`
- Escalation: `<approved route and owner>`
- Return: `<evidence, recipient, quiet case and stop condition>`

Check due window, ownership, eligibility and the latest keyed disposition
using the approved crew operating guide before performing work.

Default to bounded exponential backoff. After a complete quiet run, double
the delay to the agreed cap. Reset on meaningful change. Honor fixed due
times. Treat incomplete reads as failures. Verify actual timer changes.
