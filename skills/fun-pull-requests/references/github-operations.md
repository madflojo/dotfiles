# GitHub operations

Use these commands when `git` and authenticated `gh` are available. Substitute
verified repository values. For connectors or browsers, perform the equivalent
reads and authorized writes rather than treating these commands as mandatory.

## Inspect

```bash
git rev-parse --show-toplevel
git status --short --branch
git remote -v
gh auth status
gh repo view '<verified-owner/repository>' --json nameWithOwner,defaultBranchRef
HEAD_FIELDS='headRefName,headRefOid,headRepositoryOwner,headRepository'
gh api --method GET --paginate \
  'repos/<verified-owner/repository>/pulls' \
  -f state=open -F per_page=100 \
  -f head='<verified-head-owner>:<verified-head>' \
  --jq '.[] | {number,html_url,state,
    head: {ref:.head.ref,sha:.head.sha,repo:.head.repo.full_name},
    base:.base.ref}'
```

Filter by the verified head owner and branch, then finish every matching page
successfully before selection. Keep checking the head repository name, since an
owner may have multiple forks. Its `head`
contains the repository owner/name, branch, and SHA; `base` identifies the target.
Use only open PRs for updates. Closed/merged historical PRs are terminal records;
inspect them separately when needed, never select them for an update.

Select an existing PR only after its head repository owner and repository name,
head branch, and intended base match the verified values. During discovery,
compare its SHA with the current remote branch tip, before publishing local
commits. A stale remote head is valid for selecting the existing PR to update;
post-push verification must instead match `INSPECTED_HEAD`. Branch names alone
cannot distinguish forks. Only after a complete lookup finds no matching open
PR, continue to creation
after publishing. Stop if a candidate lacks identity fields or multiple candidates
match. If an existing PR matches, update it and read it back; do not create
another PR.

Resolve the base using `SKILL.md` before comparison. The tracking branch is
useful for publication status, not automatically for the PR base.

```bash
git fetch '<remote>'
BASE_REF='<verified-remote-base-ref>'
git log --oneline --no-merges "${BASE_REF}..HEAD"
git diff --stat "${BASE_REF}...HEAD"
git diff "${BASE_REF}...HEAD"
```

## Publish and read back

Record the exact inspected local commit before publishing. Verify the remote
repository and intended head independently of the local branch name. Only after
authorization and inspection, resolve all push URLs with
`git remote get-url --push --all <remote>`. Require exactly one destination and
verify its repository identity and expected fork owner. Record that URL below;
do not substitute the fetch URL or use a remote with multiple push destinations.
For `gh pr create`, set `PR_HEAD_ARG` to the verified branch for a same-repository
PR, or `<verified-fork-owner>:<verified-head>` for a user-owned fork targeting
upstream. `gh pr create --head organization:branch` does not support
organization-owned forks. For that case, use an authorized GitHub REST
`POST /repos/{owner}/{repo}/pulls` or browser creation path, with the verified
head repository and branch (including `head_repo` for the REST same-organization
fork case). Preserve the same target-repository and exact-SHA readback checks.
Do not run the CLI creation example for an organization-owned fork.
Keep the Git refspec branch unqualified in every case:

```bash
INSPECTED_HEAD='<reviewed-local-commit-sha>'
test "$(git rev-parse HEAD)" = "$INSPECTED_HEAD" || exit 1
PUSH_URL='<verified-single-push-url>'
git push "$PUSH_URL" "$INSPECTED_HEAD:refs/heads/<verified-head>" || exit 1
PUBLISHED_HEAD="$(git ls-remote --heads "$PUSH_URL" \
  'refs/heads/<verified-head>' | cut -f1)"
test "$PUBLISHED_HEAD" = "$INSPECTED_HEAD" || exit 1
PR_HEAD_ARG='<verified-PR-head-argument>'
gh pr create --repo '<verified-owner/repository>' \
  --base '<verified-base>' \
  --head "$PR_HEAD_ARG" \
  --title '<type(scope): concrete subject>' \
  --body-file - <<'EOF'
## Summary
<Changed behavior and reason.>

## Validation
<Actual checks and material gaps.>
EOF
```

Add `--draft` when appropriate. Read the created PR using its returned number.
Restore the recorded publication SHA and field list if using a fresh shell:

```bash
INSPECTED_HEAD='<recorded-publication-commit-sha>'
HEAD_FIELDS='headRefName,headRefOid,headRepositoryOwner,headRepository'
gh pr view '<number>' --repo '<verified-owner/repository>' \
  --json "url,state,$HEAD_FIELDS,baseRefName,isDraft,title,body"
PR_HEAD="$(gh pr view '<number>' --repo '<verified-owner/repository>' \
  --json headRefOid --jq '.headRefOid')"
test "$PR_HEAD" = "$INSPECTED_HEAD" || exit 1
```

Verify the returned head repository owner/name, branch, and base again before
claiming delivery.

If either SHA differs or cannot be read, stop and investigate the remote,
branch, or concurrent change. Do not claim the inspected revision was published
or repair the mismatch with a force push.

If creation times out, list exact head/base candidates and inspect their content
before any retry. Never assume an error means no PR was created.
