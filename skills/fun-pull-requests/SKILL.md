---
name: fun-pull-requests
description: >-
  Prepares and publishes a polished GitHub pull request with `gh`, including
  PR title and body drafting, branch review summaries, draft-vs-ready
  guidance, and `gh pr create` workflows. Use when the task involves opening,
  drafting, publishing, or summarizing a GitHub pull request for the current
  branch.
license: Apache-2.0
compatibility: Requires git and a cloned GitHub repository. Prefers authenticated GitHub CLI (gh); an authorized connector or browser can substitute for GitHub operations.
metadata:
  author: "Benjamin Cane"
  repository: "fun-pull-requests"
  tags:
    - github
    - pull-requests
    - publishing
    - review
---

# Fun Pull Requests

Prepare an accurate PR for the current branch. Keep the title and body concise,
professional, and lightly playful when appropriate. For drafting and tone, read
[writing guidance](references/writing.md); for CLI commands, read
[GitHub operations](references/github-operations.md).

## Inspect and resolve

1. Check Git status, branch, remotes, and applicable repository rules. Preserve
   user edits and partial staging. Inspect available tools and authentication;
   prefer `gh` for GitHub operations. Use an authorized connector or browser if
   `gh` is unavailable or authentication fails. If none works, draft locally
   and report the missing access; do not require login when a usable transport
   already exists.
2. Check for an existing PR for the exact repository and head before creating
   another. For updates, use its verified base unless the user requests a
   change. Otherwise resolve the base in this order:
   - Explicit user or repository target, including an established stacked base.
   - Repository default branch from GitHub.
   - Verified remote HEAD.
   A feature branch's tracking upstream identifies its publishing destination;
   it is not evidence of the intended integration base. If the remaining
   signals conflict or fail, ask for the base instead of guessing.
3. Fetch the authoritative remote when available, then inspect commits in
   `BASE_REF..HEAD` and changes in `BASE_REF...HEAD`. The three-dot diff shows
   changes since the merge base. Confirm intended scope and disclose stale or
   unavailable upstream evidence. For example, `feature/widget` tracking
   `origin/feature/widget` normally targets the verified default `main`, with
   a diff of `origin/main...HEAD`.

## Draft or publish

Draft-only requests stop before commits, pushes, or PR creation. Check human
or applicable standing authorization before each mutation; an explicit request
to publish the PR includes the necessary scoped branch push. Honor repository
restrictions and retained approval gates.

Draft the title and body from the inspected changes. Explain behavior, why it
matters, relevant validation and material risks. Distinguish tests actually run
from planned checks. Prefer a draft PR for incomplete work or known failing
checks; use ready status for completed scope unless directed otherwise.

For publication, record the inspected local SHA and push to the explicit remote
head ref, even when its name differs from the local branch. Verify the remote
head SHA matches before creating with an explicit base, head, title, and body.
Use `--body-file` or a literal heredoc to preserve Markdown and avoid shell
substitution. Read back
repository, URL/number, head/base, title/body, and draft state; require its
`headRefOid` to match the inspected SHA before reporting success. Fix
discrepancies within authority and verify again; unresolved readback gaps remain
visible.

## Recover safely

The user's publication authorization survives a transport change for the same
repository, branch, base, and reviewed content. Authentication failure does not
require another publication confirmation. A permission denial still requires
its stated resolution and must not be bypassed through another tool.

After a timeout or ambiguous create, inspect live PRs for the exact head/base
and requested content before retrying. Reuse a matching PR and verify it. If
state cannot be established, stop creation and report the uncertainty. If no
authorized transport works, return the prepared title/body and access blocker.

## Follow-up handoff

After creation, record the verified PR URL, repository, head/base, originating
chat, requested outcome, accountable follow-up owner, permitted actions and
human authority, next check, and stopping condition. Reuse an existing
authorized owner or schedule; do not create a schedule or expand its scope
implicitly. The originating chat retains responsibility until an authorized
transfer is accepted. PR creation grants no ongoing repair or merge permission.

Use `work-follow-up` when available for registration and later inspections.
Otherwise record these fields in durable chat history or authorized storage.
Confirm owner acceptance and a covering wake before reporting configured
follow-up; call it active only after an inspection covers this PR. With no
mechanism, report “PR opened; no ongoing follow-up configured.”

## Deliver

For a draft, return the proposed title/body, resolved base and evidence,
validation gaps, and draft/ready recommendation. After publishing, return the
verified PR URL, brief change summary, checks, follow-up owner/status and next
check. Include commands when the user requests them; do not repeat a full body
already visible at the verified PR.
