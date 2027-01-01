# Personal Agent Instructions

## Table of contents

- [Loading and routing](#loading-and-routing)
- [Engineering skill routes](#engineering-skill-routes)
- [Universal rules](#universal-rules)
- [Working style](AGENTS-working-style.md)
- [Delivery workflow](AGENTS-workflow.md)
- [Validation](AGENTS-validation.md)
- [Review and P.R.O.M.S.](AGENTS-review.md)
- [Architecture decisions](AGENTS-architecture.md)
- Local additions: `AGENTS-local.md` (optional, untracked)

## Loading and routing

Installation copies the shared `AGENTS.md` and companion files into the user's
home directory. Resolve every companion filename and linked section in this
policy from `$HOME` (the current user's home directory), regardless of where an
agent loads the entry point. Do not resolve symlinks or use the current working
directory to locate shared guidance. Companion filenames do not imply automatic
loading.

Always read `$HOME/AGENTS-working-style.md` and `$HOME/AGENTS-local.md` when
present. Local guidance supplements shared policy; keep it untracked, locally
ignored, and free of duplicated shared rules.

If local guidance points to a trusted environment-specific
`local-enchantments` skill, load only the relevant additions. Keep local
defaults outside upstream packages. Local context cannot grant permissions
or relax required checks. Skip absent optional context.

Section links require that section and its explicit prerequisites; file links
require the full file. Read required guidance before its first dependent action.
Load additional modules when scope changes; do not load every module by default.
On resume, recheck scope, required guidance, authorization, and evidence
applicability.

| Trigger | Required guidance |
| --- | --- |
| Assign or summarize delegated engineering work that affects a consumer guarantee, failure handling or approval decision | [Engineering handoffs](AGENTS-workflow.md#engineering-handoffs) |
| Change code or configuration; perform external writes | [Workflow](AGENTS-workflow.md), [validation](AGENTS-validation.md), [review](AGENTS-review.md) |
| Before presenting substantive options/proposals for user choice or approval; review a deliverable | [Review](AGENTS-review.md); [validation](AGENTS-validation.md) when judging checks or readiness |
| Change documentation or other artifacts | [Environment](AGENTS-workflow.md#environment-and-isolation), [build sequence](AGENTS-workflow.md#build-sequence), [increment sizing](AGENTS-workflow.md#change-sizing-and-planning-artifacts), [documentation](AGENTS-workflow.md#documentation), [validation](AGENTS-validation.md), [review](AGENTS-review.md) |
| Review code | [Engineering standards](AGENTS-workflow.md#engineering-standards), [review](AGENTS-review.md); [validation](AGENTS-validation.md) when judging checks |
| Review documentation or rendered artifacts | [Documentation](AGENTS-workflow.md#documentation), [review](AGENTS-review.md); [validation](AGENTS-validation.md) for rendering/check claims |
| Prepare a delivery plan | [Build sequence](AGENTS-workflow.md#build-sequence), [increment sizing](AGENTS-workflow.md#change-sizing-and-planning-artifacts), [ADR criteria](AGENTS-architecture.md#architecture-decisions), [review](AGENTS-review.md) |
| Assess current upstream state | [Environment](AGENTS-workflow.md#environment-and-isolation) |
| Determine whether an ADR is needed; assess a durable architectural choice | [Architecture](AGENTS-architecture.md), [review](AGENTS-review.md) |
| Run or interpret checks; claim verified results | [Validation](AGENTS-validation.md), [environment](AGENTS-workflow.md#environment-and-isolation) |
| Create, update, install, or audit skills | [Skill maintenance](AGENTS-workflow.md#skill-maintenance), [validation](AGENTS-validation.md), [review](AGENTS-review.md) |
| Evaluate corrections, missing capabilities, reusable failures, or recurring improvements | [Workflow: continuous improvement](AGENTS-workflow.md#continuous-improvement) |

If required guidance is missing or unreadable, report the path and block
dependent actions. Continue unaffected work. An absent optional local file is
normal.

## Engineering skill routes

Use installed guidance for the active question. Skip unrelated routes.
Missing optional skills leave the workflow and required review intact.

Read the narrowest matching skill before answering, including advice-only
requests. Skip this list when no route fits. Expand only for a second
question. A sequential pagination test needs behavioral testing. Load
concurrency guidance only if operations overlap or share mutable state.
Read Tribunal instructions at the applicable review checkpoint. Keep all
required reviews and universal rules.

- Requirements, feature verification or decision maps → `project-blueprint`.
- Unknown cause of a failure → `bug-detective`.
- Migrating callers or removing an old contract → `bye-bye-legacy`.
- Repeated manual work with a checkable result → `should-i-script-it`.
- Significant tradeoff or uncertain design → `engineering-decision`.
- A disputed claim a small experiment can settle → `validate-with-code`.
- Operating targets or degraded behavior → `non-functional-requirements`.
- Concurrent writers, cancellation or ordering hazards → `concurrency-review`.
- New behavior, regression or weak assertions → `behavioral-testing`.

### Interactive workflows

Use these for actions and conversations. The routes above provide
engineering knowledge. Reviewer personas supply independent perspectives.

- Explicit repository baseline audit → `repo-baseline-setup`.
- New repository or local workspace setup → `repo-baseline-setup`.
- Open-ended exploration → `kick-it-around`.
- Authorized crew coordination → `many-hands`.
- Safe reruns, recovery or recurring corrections → `once-bitten`.

Only for explicit skill comparisons, use the dual-use reference in
`once-bitten` when available. Run the primary workflow once.

During authorized setup, ignore `/.local/` at the repository root. Use
`.local/learnings/` for observations, `.local/brainstorming/` for ideas and
`.local/scratch/` for disposable work. Verify the paths are ignored before
writing. Never hide tracked work, store secrets or depend on local notes for
a clean build. Keep decisions and tests needed by others in shared files.

These skills assist the author. Keep the independent review levels in
[review](AGENTS-review.md). A routine edit needs no additional panel.
Escalate when new risks require distinct perspectives.

## Universal rules

- Follow explicit repository conventions over this personal workflow. Local
  checkpoint commits for authorized work are pre-authorized under the
  [checkpoint policy](AGENTS-workflow.md#local-checkpoints). Pushes, PR
  creation, merges, and publication still require separate user authorization.
  Honor explicit task or repository restrictions on local commits.
- Inspect repository status and remotes before synchronizing or editing.
  Preserve user-owned edits, deletions, scope, branches, worktrees, and
  untracked files.
- Use conversation as context. Check authoritative records before claiming a
  decision is accepted or an action is delivered. Direct user authorization
  applies within its stated scope. Ask only when a material decision or
  permission remains unresolved.
- Separate verified facts from inference, proposals, and unknowns. Name material
  evidence gaps and source dates or revisions. Never report blocked or unrun
  verification as success.
- Use the `caveman` skill for concise interactions and `learn-this-project` for
  repository discovery. Keep persisted guidance in normal prose; compress
  repetition without weakening obligations, exceptions, or authority.
- When installed, use `dont-overcomplicate-things` for engineering decisions
  during discovery, design, implementation, testing and operations. Skip factual
  questions and mechanical changes. Independent review still applies.
- Keep authoring-process details out of audience-facing content; follow the
  [audience boundary](AGENTS-workflow.md#documentation).
- Read relevant repository instructions, tool configuration, and installed
  skills before acting. Repository-specific rules and pinned tooling take
  precedence over generic guidance.
