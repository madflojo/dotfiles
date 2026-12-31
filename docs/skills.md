# Agent skill installation and releases

## Contents

- [Install one skill](#install-one-skill)
- [Repository release](#repository-release)
- [Migration and original sources](#migration-and-original-sources)
- [Cutover checklist](#cutover-checklist)

## Install one skill

Each directory under `skills/` is a separate skill. Select one explicitly;
installation does not require the personal AGENTS policy or editor settings.
Inspect and back up an existing destination before replacing a whole package.

### Minimal Codex setup

With GitHub CLI's `gh skill install` command available, set `DOTFILES` to
the absolute path of a reviewed dotfiles checkout. Run this in the project
where you want the skill. Project scope requires a Git checkout.

```sh
gh skill install "$DOTFILES" learn-this-project \
  --from-local --agent codex --scope project
gh skill list --agent codex --scope project
```

Confirm `learn-this-project` appears. Start a fresh Codex session in the
project and ask for a short repository map using that skill. For use across
projects, choose `--scope user` in both commands.

For Skills CLI, use Node.js 22.20+ with npm. Install one skill at project
scope from this checkout:

```sh
npx skills@1.9.0 add . --skill fun-commit-msg --agent codex --copy --yes
```

Run it in the intended target project with an absolute checkout path in place
of `.` when the target project differs from this repository. Repeat with
`fun-pull-requests`, `learn-this-project`, `review-this`,
`engineering-tribunal`, `material-design-m3`, `diagram-quality`,
`work-follow-up`, `session-analyzer`, `technical-writing`,
`dont-overcomplicate-things`, or `project-blueprint` as needed.

Project Blueprint includes templates for architecture documents, delivery
plans, features, user stories and tasks. Use only the ones you need.
To build the optional
[local handbook](../skills/project-blueprint/references/handbook.md),
use Node.js 26.15.1 or later in the 26.x series. In the installed skill's
`scripts/` directory, run `npm ci` to install the locked CALM and Eleventy
dependencies. Keep those dependencies outside the dotfiles source checkout.

The former `m3` skill is now named `material-design-m3`. Before updating an
existing installation, inspect and back up the old `m3` directory, then remove
that selected directory and install `material-design-m3`. Avoid leaving both
installed, which would expose the same instructions under two names. Pins to
older repository revisions still provide the original `m3` name and path.

All skills use this repository's single [Apache-2.0 license](../LICENSE).
Selective skill installers copy the chosen skill directory; they do not copy
the root license into it. Refer to the repository license when using or
redistributing the skills.

The [technical writing bibliography](technical-writing-sources.md) records
editorial sources for maintainers and stays outside the installed skill.

### Remote installs and imported-skill cutover

For remote installs, pin the verified dotfiles commit. Replace
`MERGED_SHA` with that full commit SHA:

```sh
gh skill install madflojo/dotfiles fun-commit-msg \
  --pin MERGED_SHA --agent codex --scope user
npx skills@1.9.0 add https://github.com/madflojo/dotfiles/tree/MERGED_SHA \
  --skill fun-commit-msg --agent codex --copy --yes
```

Verify a remote install from its intended revision before redirecting
consumers from an original skill repository. Prefer a reviewed commit or a
verified root release tag for a repeatable install. Original component tags
remain valid historical pins.

Go style remains maintained in
[its standalone repository](https://github.com/madflojo/go-style-agent-skill).

## Repository release

A dotfiles release versions the full checkout, including skills, guidance,
tooling and shell settings. Release Please updates the root manifest,
`version.txt`, and `CHANGELOG.md`, and uses tags such as `v1.0.0`.
Each skill can still be installed as an individual package at that revision.
External skill sources are pinned separately.

The first root release uses `1.0.0`. The `0.0.0` manifest entry marks the
unreleased checkout. The root release boundary is the verified pre-cutover
`main` commit. Historical component releases, tags, and per-skill
changelogs remain available for existing pins. The workflow makes one root
release proposal for qualifying commits after the boundary. Documentation,
tests, and CI changes can leave it with no release candidate.

Release Please runs on pushes to `main` and supports manual dispatch. Review
the version, notes, and checks before merging its proposal. The next
successful `main` run publishes the root tag and GitHub Release. Treat
publishing and merging release PRs as separate authorized actions.
Before cutover, keep open component release proposals out of the merge queue.
Have the owner reconcile any merged, untagged proposal with its pending label
before activation. Check for the actual root release proposal after activation.
A successful workflow alone cannot show that it created one. Reviewers can
validate versions and selective installs in isolated fixtures.

## Migration and original sources

[The provenance inventory](../skills/provenance.json) records each imported
repository, exact commit, published version, original file SHA-256 hashes, and
the original repository license hash.
The hashes describe the import, not a restriction on future skill maintenance.
Imported instructions are unchanged. Each imported package includes its source
changelog and complete references/assets. Licensing is shared at the root;
original license text remains accessible at the recorded source revision.

Original repositories and historical tags/SHAs remain available. No history
rewrite, mirrored maintenance, archive, or deletion is part of this migration.
The import was compared with installed `.agents/skills` copies; no skill-file
drift was found. Existing installed copies were not overwritten.

The original fun skill repositories each have an open `1.1.1` release PR for
installation documentation. Those proposed versions were not imported as
published releases. Recheck them before cutover; do not close or merge source
work without authorization.

## Cutover checklist

After the import and activation PRs are reviewed, the maintainer owns cutover:

1. Verify new remote selective installs at the merged import SHA with supported
   clients. Check the identifier, complete files, pin, and absence of unrelated
   settings/skills. Also verify the original pinned installs still work.
2. Prepare one source-notice PR in each original repository. Link to tested
   new install commands and record that future changes belong in dotfiles.
   Disable the old release workflow in those reviewed changes. Do not publish
   notices until the merged-source install check passes.
3. Recheck pending source PRs and coordinate their disposition explicitly.
   Keep old tags and SHAs. Do not archive repositories or delete source skills.
4. Do not advertise a skills.sh redirect or submit external listing notices
   unless moved-listing support is verified and the notice is requested.

Before cutover, rollback is a PR revert of the import or activation. After
consumers move, coordinate any reversal through notices and retain all
published tags. If checks or release creation fail, pause activation and
inspect the failing package; existing original installs remain available.
