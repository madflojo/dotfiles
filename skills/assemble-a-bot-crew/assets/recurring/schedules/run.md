# Scheduled assignment template

- Inputs and authority: `<owner, approved sources and scope>`
- Due condition: `<window, time zone and last completed checkpoint>`
- Action: `<bounded work, cost ceiling and exclusions>`
- Recovery: `<assignment key, occurrence identity, result and retry budget>`
- Escalation: `<approved route and owner>`
- Return: `<evidence, recipient, quiet case and stop condition>`

Check due window, ownership, eligibility and the latest keyed disposition
using the approved crew operating guide before performing work.

Use the approved polling policy. For adaptive checks, the default starts
at 5 minutes and caps at 24 hours. Double the delay after a complete quiet
run and reset to the starting interval on meaningful change. Honor fixed
due times. Treat incomplete reads as failures. Verify any authorized timer
change.
