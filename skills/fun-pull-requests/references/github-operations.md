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

Only after authorization and inspection:

```bash
git push -u '<remote>' HEAD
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
```

If creation times out, list exact head/base candidates and inspect their content
before any retry. Never assume an error means no PR was created.
