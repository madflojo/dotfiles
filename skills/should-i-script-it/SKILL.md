---
name: should-i-script-it
description: Decide whether to automate a repeated manual check, script a recurring task or turn repeated instructions into deterministic validation. Skip one-off edits and subjective choices.
license: Apache-2.0
---

# Should I script it?

Show two real examples of the repeated work, or one costly failure worth
preventing. Identify the exact input, output, acceptable variation and
who maintains the rule. Keep decisions about intent with a person.

1. Try the existing command, type, test, schema or linter first. Put a
   shared invariant beside the code that owns it. Use a skill helper for
   a portable task across repositories.
2. Compare manual effort over expected uses with authoring, setup, review
   and maintenance. Include tool calls and correction time. If the work
   rarely repeats or keeps changing, keep a short example instead.
3. Prototype the smallest check in disposable space when authorized.
   Include a known failure, a nearby valid case and incomplete input.
   Report uncertainty separately. Default to reading data. Never execute
   unknown repositories to inventory them.
4. Replay the same inputs manually and with the helper. Compare missed
   defects and false alarms before measuring savings. Preserve a useful
   fixture. Document invocation, failure behavior, owner and when to
   retire the rule. Ask for any missing authority before changing CI.

A baseline scan can report that a Makefile declares a test target.
It cannot establish that the target runs meaningful tests. Keep that
judgment in the review and avoid running arbitrary recipes during discovery.
