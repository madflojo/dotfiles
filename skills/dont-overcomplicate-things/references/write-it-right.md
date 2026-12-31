# Write it right

Open the rows that can change the implementation. Keep routine edits in
the common path. For other decisions, see [writing code](writing-code.md).

## Common path

Find the consumer and the supported runtime. Check the standard library,
project helpers and dependencies already in use before writing a helper.
Follow the established entrypoint and run the smallest check that can catch
the mistake.

## Where to go

| Intent | Pitfall | Action |
| --- | --- | --- |
| Parse input | Convenient API changes accepted inputs | [Check versions](writing-code.md#revisit-old-assumptions) |
| Hold or share data | View outlives its buffer | [Choose ownership](ownership-effects.md#state-and-lifetime) |
| Acquire or publish | Exit leaks or exposes partial work | [Trace cleanup](ownership-effects.md#effects-and-partial-failure) |
| Preserve a decision | Different failures collapse | [Keep distinctions](writing-code.md#preserve-what-callers-can-distinguish) |
| Add API or state | Facts drift and exports grow | [Keep an owner](ownership-effects.md#contracts-and-cost) |
| Work at scale | Copies, calls or scans multiply | [Check a budget](ownership-effects.md#resource-budgets) |

For a CLI, route, job or package export, open the installed
`behavioral-testing` skill and follow `references/entrypoints.md`.
For overlapping operations, open `concurrency-review`. For a disputed cost
claim, open `validate-with-code` and measure before changing the design.
