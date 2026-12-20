# API and configuration references

## Organize for lookup

Use exact public names as entry headings. Group related operations or
settings consistently. State the version and applicability when behavior
varies. Put the purpose and most important constraint first.

- For an operation, describe inputs, prerequisites, side effects, return
  values, and errors. State what a successful response establishes.
- For a field, give its type, units, accepted values, required status,
  default, and validation behavior where defined. Distinguish omitted,
  empty, zero, and null values when behavior differs.
- For a setting, explain when it takes effect, which value takes precedence,
  and whether existing work changes. Do not infer precedence from examples.
- For an error, preserve the exact code and message. Explain the known
  condition, effect on state, and supported recovery. Distinguish a known
  cause from a diagnostic possibility.

## Format literals consistently

Use inline code for field names, flags, paths, values, and short commands.
Preserve case, punctuation, whitespace where significant, and spelling.
Keep sentence punctuation outside the literal unless it belongs to the value.
Use the exact visible label for interface controls. Distinguish a button
label from a command with the same name.

Separate input and output blocks. Identify placeholders and show how to
replace them. Use fictitious values for secrets and personal data. Label
illustrative output and do not imply the example ran successfully.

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
