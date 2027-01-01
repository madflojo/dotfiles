# Entrypoints and executable examples

Follow the actual command, route, job registration or package export to the
changed behavior. When wiring changed, build or invoke the documented entry
point with the real arguments and configuration. Inspect observable output,
side effects and failure status. Substitute external systems at a controlled
boundary without skipping the wiring under test.

- Weak. Call a handler in a unit test after changing route registration.
- Better. Start the application with its normal route setup. Send one valid
  and one rejected request to the public path. Keep targeted handler checks
  for input combinations that do not need the whole application.

Check the runner output for the intended tests. A green exit with zero
matches, skipped cases or only unrelated tests supplies no evidence for the
change. Check that the CI command selects the same cases.

Run public examples as written from a clean consumer setup against supported
APIs. When practical, make examples executable in the normal test runner and
assert their output. If a live example would publish data or change external
state, use an isolated substitute and disclose the difference.
