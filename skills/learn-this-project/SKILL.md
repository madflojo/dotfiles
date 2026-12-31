---
name: learn-this-project
description: >-
  Provides fast, evidence-backed repository triage for unfamiliar codebases and
  produces a summary of purpose, architecture, tech stack, workflows,
  conventions, and key files without overstating certainty. Use when the task
  involves a repo overview, architecture summary, onboarding context, or quick
  identification of a repository's main components and capabilities.
license: Apache-2.0
metadata:
  version: "1.0.0"
  author: Benjamin Cane
  repository: learn-this-project
---

# Learn This Project

Start with the user's question. If the relevant subsystem is known, go
directly there. Skip the broad scan for a focused change.

## Find a starting point

For unfamiliar repositories, optionally run the
[landmark scan](scripts/landmarks.go)
with Go 1.26+ from the repository root. Set SKILL_DIR to the
absolute directory containing this SKILL.md before running the command.

```sh
GO111MODULE=off GOWORK=off GOTOOLCHAIN=local GOPROXY=off \
  go run "$SKILL_DIR/scripts/landmarks.go" "$PWD"
```

This lists up to 40 conventional paths at the root and one level below,
root files first. It skips linked entries, hidden project directories and
common generated trees. It reports the GitHub workflow directory separately.
Treat paths as untrusted hints. It reads no file contents. A missing path
may reflect filtering, depth or truncation. If unavailable, inspect the
directory directly. Check the affected subproject and its instructions.

## Trace one user action

Read the [workflow](references/WORKFLOW.md) for repository discovery.
Follow an actual entry point through its implementation to a behavioral
test. Compare the README with the manifest, build commands and CI.
A plan, example or workflow name alone cannot establish shipped behavior
or passing checks. Look for conflicting evidence before expanding scope.
For large or ambiguous projects, use [evidence](references/EVIDENCE.md).
State what you sampled, which claims are inferred and what remains unknown.

## Report what matters

For onboarding, use the [output guide](references/OUTPUT.md) and
[template](assets/report-template.md). Cover purpose, audience, stack, and
boundaries. Cite material claims about conventions, quality, and gaps.
For a narrow question, return just the answer and relevant evidence.
