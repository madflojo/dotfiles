# API and configuration references

## Contents

- [Organize for lookup](#organize-for-lookup)
- [Format literals consistently](#format-literals-consistently)
- [Example entry](#example-entry)
- [Check the reference](#check-the-reference)

## Organize for lookup

### Use exact entry names

Group related entries consistently. Lead with the public name, purpose, and
any version limit.

- **Incorrect.** Timeout options
- **Correct.** `read_timeout_ms` limits how long version 3 waits for a read.
- **Why.** Readers can search for the literal setting and check applicability.

### Specify the operation contract

Describe prerequisites, input, output, side effects, and what a successful
response establishes.

- **Incorrect.** Create an export with this endpoint.
- **Correct.** `POST /exports` requires a workspace ID. It creates a job and
  returns the job ID before the file is ready.
- **Why.** The response identifies a job without promising a completed file.

### Explain field values

State the type, unit, required status, range, default, and validation
behavior. Distinguish omission, zero, empty, and null when defined.

- **Incorrect.** Set the delay to a small number.
- **Correct.** `delay_ms` accepts integers from 0 to 500. Omission selects 50
  ms. Zero disables the delay.
- **Why.** A caller can predict both default and explicit behavior.
- **Exception.** Report undocumented null handling as unknown.

### Document precedence and timing

State which value wins, when a change applies, and how it affects existing
work.

- **Incorrect.** Change the timeout to update requests.
- **Correct.** The flag overrides the configuration file. After reload, only
  new requests use the updated timeout.
- **Why.** Readers know which value governs active requests.
- **Exception.** Never infer precedence from a single example.

## Format literals consistently

### Keep literals exact

Use inline code for names, flags, values, paths, and short commands. Match
spelling, case, whitespace, and punctuation.

- **Incorrect.** Set the `retryCount.` field.
- **Correct.** Set the `retry_count` field.
- **Why.** The period belongs to the sentence. The field name must match the
  schema.

### Distinguish controls from commands

Use the visible label for a control and code formatting for a command.

- **Incorrect.** Click sync or type Sync.
- **Correct.** In the console, select **Sync**. In the terminal, run
  `sync-tool`.
- **Why.** Readers can identify which interface accepts each action.

### Separate input from output

Label command and result separately. Explain placeholders and use fictitious
values for sensitive data.

- **Incorrect.** Run `lookup NAME found`.
- **Correct.** Replace `NAME` with the account name in `lookup NAME`.
  Run the command. Example output is `found`.
- **Why.** Readers can tell what to type and which text is illustrative.
- **Exception.** Use separate blocks for multiline samples. Do not imply
  execution without evidence.

### Document errors precisely

Preserve the literal code and message. State known effects and supported
recovery.

- **Incorrect.** “Connection failed” means the server crashed.
- **Correct.** `E12` reports `can't connect`. Check the configured endpoint
  before retrying.
- **Why.** The message identifies the symptom and leaves the cause open.

## Example entry

Assume a hypothetical client accepts integer retry counts from 0 through 5,
defaults to 2, and rejects values outside the range.

### `max_retries`

This optional integer ranges from 0 through 5. It controls how many
additional attempts the client can make after the initial request.

| Value | Behavior |
| --- | --- |
| Omitted | The client permits up to two retries. |
| `0` | The client makes the initial attempt only. |
| `1` through `5` | The client permits up to the specified number of retries. |
| Outside the range | The client rejects the value. |

The default permits up to three attempts in total. The example makes no
claim about which errors permit a retry. Document that policy separately
when the source defines it.

## Check the reference

Compare field names and values with the authoritative schema or interface.
Check examples against the documented range and defaults. If implementation
and specification differ, identify the affected version and the discrepancy.
