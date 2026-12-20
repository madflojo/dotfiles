# Procedures, setup, and troubleshooting

## Establish a safe starting point

Name the result in the heading. State where to work, which version the
instructions cover, and what access, tools, and initial state they require.
Explain how to identify the correct target when multiple environments exist.
Skip an introductory sentence that merely repeats the heading.

Place conditions before the actions they govern. If readers must choose a
path, state the decision criterion first. Give each path a descriptive
heading and indicate where the paths rejoin.

## Write steps in execution order

1. Use a direct command for each action. Give a single action its own
   sentence or bullet. Number a sequence with multiple steps.
2. Name the location before the action when it could be ambiguous.
   For example, “In the staging console, select **Exports**.”
3. Keep the command, placeholder definitions, and expected result together.
   Explain which values the reader supplies. Separate commands from output.
4. State the observable result before a dependent step. If progress takes
   time, describe the completion signal. Supply a timeout only when known.
5. Explain when to stop, how to diagnose an unexpected result, and how to
   recover when a verified recovery path exists. Never promise reversibility
   without evidence. Finish with a check of the reader's intended outcome.

If two actions must occur simultaneously, say so explicitly. Do not
separate them into ordered steps that imply one finishes first.

## Choose the right notice

Use the project's hazard terminology where defined. Put the risk and
preventive action before the affected step, where readers can still act.

| Form | Use |
| --- | --- |
| Ordinary step | A required action or prerequisite. Never hide it in a note. |
| Note | Optional context that readers can skip without affecting success. |
| Caution | A potential problem that readers can prevent or recover from. |
| Warning | A serious consequence such as irreversible loss of data. |

State the condition, consequence, and preventive action. Avoid stacking
notices. If every step has a note, move required information into the steps.

## Example of a precondition and stop rule

Suppose a test workspace permanently removes exports when deleted. Its
console displays the workspace name and lists exports still in progress.

> **Warning.** Deleting a workspace permanently deletes its exports.
> Save any exports you need before deleting the workspace.
>
> 1. In the test console, compare the workspace name with the requested
>    deletion target. If the names differ, stop.
> 2. Check the list of active exports. If any export is still running,
>    wait for it to finish before continuing.

This example covers preconditions only. A complete procedure would also
need the verified deletion action and a check that the target was removed.

## Troubleshoot from observable symptoms

Start with the symptom or literal error. Give a check that distinguishes
plausible causes. For each result, identify the next action and how to
confirm recovery. For example, preserve the message `can't connect` exactly.
The message alone does not establish a network outage or a server failure.
