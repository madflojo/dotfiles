# One task, two perspectives

Use only for an explicitly requested comparison. Pick one relevant pair.
The local skill guides the work. Read the counterpart as reference material
only. Preserve normal permissions, validation and independent review.
Execute the task once. Never run a second workflow, install missing tools,
add an approval step or spawn another agent for the comparison.

| Activity | Local skill | Reference |
| --- | --- | --- |
| Explore options | kick-it-around | brainstorming |
| Delegate work | many-hands | subagent-driven-development |
| Test behavior | behavioral-testing | test-driven-development |
| Recover | once-bitten | self-healing |
| Learn from feedback | once-bitten | self-improvement |
| Simplify | dont-overcomplicate-things | simplify-and-harden |

Return one compact JSON line per trial when the format allows.
Use the two skill names, an outcome (keep, borrow, tie or unavailable),
a concrete observation and a check for the next trial. Distinguish a
predicted advantage from an observed result. If the reference is missing,
report unavailable and continue the task. Never invent a comparison.

```json
{
  "local": "kick-it-around",
  "reference": "brainstorming",
  "outcome": "keep",
  "evidence": "The reference adds design approval before building.",
  "next": "Try an unresolved migration."
}
```

Return the record to the caller. Omit private details and source excerpts.
Only when authorized, append it to an ignored, verified project-local
`.local/learnings/skill-trials.jsonl`. Group by pair and outcome, then read
the evidence before proposing a change. Keep ordinary tasks free of trial
reports. Never change shared guidance automatically.
