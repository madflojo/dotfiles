# Procedures, setup, and troubleshooting

## Contents

- [Establish a safe starting point](#establish-a-safe-starting-point)
- [Write steps in execution order](#write-steps-in-execution-order)
- [Choose the right notice](#choose-the-right-notice)
- [Example of a precondition and stop rule](#example-of-a-precondition-and-stop-rule)
- [Troubleshoot from observable symptoms](#troubleshoot-from-observable-symptoms)

## Establish a safe starting point

### Name the goal and prerequisites

Use a task heading. State the relevant environment, version, access, tools,
and starting state before work begins.

- **Incorrect.** Getting started
- **Correct.** Export test data. Sign in to the staging console with export
  access.
- **Why.** Readers can confirm the target and required permission before
  acting.
- **Exception.** Skip an introduction that only repeats the heading.

### Put conditions before actions

State the branch criterion first. Give longer paths distinct headings and
identify where they rejoin.

- **Incorrect.** Restart the worker if it is idle.
- **Correct.** If the worker is idle, restart it. Otherwise, wait for active
  jobs to finish before restarting it.
- **Why.** A reader following the first words cannot miss the prerequisite.

## Write steps in execution order

### Give one action per step

Start with the location when needed. Use direct commands. Number dependent
actions and leave a single action unnumbered.

- **Incorrect.** A file should be chosen and imported.
- **Correct.**
  1. In the staging console, select the file.
  2. After the preview appears, select **Import**.
- **Why.** The location and preview identify when the second action is
  available.
- **Exception.** For simultaneous actions, explicitly state the overlap. For
  example, hold **Shift** while selecting the last row.

### Explain the command and result

Keep the command, substitutions, and expected result together. Distinguish
supplied values from literal text.

- **Incorrect.** Run `jobs show ID` and proceed.
- **Correct.** Replace `ID` with the job ID. Run `jobs show ID`. Continue only
  when the state is `ready`.
- **Why.** Readers know what to replace and which state permits progress.

### Provide stop and recovery criteria

State what to check before the next action. End with a check of the intended
outcome.

- **Incorrect.** Wait a bit and try again.
- **Correct.** Wait for the import to finish. If it fails, stop and inspect
  the error report. After success, compare the imported row count with the
  source.
- **Why.** The reader can distinguish ongoing work, failure, and success.
- **Exception.** Give timeouts and recovery steps only when verified. Do not
  promise a rollback without a supported path.

## Choose the right notice

### Keep required actions in the procedure

Follow project hazard terms. Reserve notes for optional context. Move stacked
notices into the relevant steps.

- **Incorrect.** Note that a backup is required.
- **Correct.** Before starting the migration, verify that the backup
  completed.
- **Why.** Readers who skip notes still see the prerequisite.

### Put hazards before the affected step

State the condition, consequence, and prevention. Use a caution for a
recoverable problem and a warning for serious or irreversible harm.

- **Incorrect.** Delete the workspace. Warning, exports will be lost.
- **Correct.** **Warning.** Deleting the workspace permanently removes its
  exports. Save required exports before deletion.
- **Why.** The reader can prevent the loss before taking the action.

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

### Distinguish symptoms from diagnoses

Start with the exact error. Give a discriminating check, the supported action
for each outcome, and a recovery check.

- **Incorrect.** The server is down. Retry until it works.
- **Correct.** For `can't connect`, compare the configured endpoint with the
  documented one. Correct any mismatch and verify connectivity. If the
  endpoints match, check service status.
- **Why.** The symptom alone does not establish a server outage.
