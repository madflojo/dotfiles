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
gh repo view --json nameWithOwner,defaultBranchRef
gh pr list --state all --head '<head-branch>' \
  --json number,url,state,headRefName,baseRefName
```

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
authorization and inspection:

```bash
INSPECTED_HEAD='<reviewed-local-commit-sha>'
test "$(git rev-parse HEAD)" = "$INSPECTED_HEAD" || exit 1
git push -u '<remote>' 'HEAD:refs/heads/<verified-head>'
PUBLISHED_HEAD="$(git ls-remote --heads '<remote>' \
  'refs/heads/<verified-head>' | cut -f1)"
test "$PUBLISHED_HEAD" = "$INSPECTED_HEAD" || exit 1
gh pr create \
  --base '<verified-base>' \
  --head '<verified-head>' \
  --title '<type(scope): concrete subject>' \
  --body-file - <<'EOF'
## Summary
<Changed behavior and reason.>

## Validation
<Actual checks and material gaps.>
EOF
```

Add `--draft` when appropriate. Read the created PR using its returned number:

```bash
gh pr view '<number>' \
  --json url,state,headRefName,headRefOid,baseRefName,isDraft,title,body
PR_HEAD="$(gh pr view '<number>' --json headRefOid --jq '.headRefOid')"
test "$PR_HEAD" = "$INSPECTED_HEAD" || exit 1
```

If either SHA differs or cannot be read, stop and investigate the remote,
branch, or concurrent change. Do not claim the inspected revision was published
or repair the mismatch with a force push.

If creation times out, list exact head/base candidates and inspect their content
before any retry. Never assume an error means no PR was created.
