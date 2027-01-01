# Scheduled assignment template

- Inputs and authority: `<owner, approved sources and scope>`
- Due condition: `<window, time zone and last completed checkpoint>`
- Action: `<bounded work, cost ceiling and exclusions>`
- Recovery: `<key, existing result, retry budget and escalation route>`
- Return: `<evidence, recipient, quiet case and stop condition>`

Default to bounded exponential backoff. After a complete quiet run, double
the delay to the agreed cap. Reset on meaningful change. Honor fixed due
times. Treat incomplete reads as failures. Verify actual timer changes.
