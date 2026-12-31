# Agent skill installation and releases

## Contents

- [Install one skill](#install-one-skill)
- [Independent releases](#independent-releases)
- [Migration and original sources](#migration-and-original-sources)
- [Cutover checklist](#cutover-checklist)

## Install one skill

Each directory under `skills/` is a separate skill. Select one explicitly;
installation does not require the personal AGENTS policy or editor settings.
Inspect and back up an existing destination before replacing a whole package.

### Minimal Codex setup

With GitHub CLI's `gh skill install` command available, set `DOTFILES` to
the absolute path of a reviewed dotfiles checkout. Run this in the project
where you want the skill.

```sh
gh skill install "$DOTFILES" learn-this-project \
  --from-local --agent codex --scope project
gh skill list --agent codex --scope project
```

Confirm `learn-this-project` appears. Start a fresh Codex session in the
project and ask for a short repository map using that skill. For use across
projects, choose `--scope user` in both commands.

For Skills CLI, install one at project scope from this checkout:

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
use Node.js 26.15 or later in the 26.x series. In the installed skill's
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
consumers from an original skill repository. A published component tag and
a verified consumer cutover are separate milestones. Without a pin, GitHub
CLI can select the repository's latest release, which may belong to a
different skill. After a real component release exists,
pin its tag, such as `fun-commit-msg-v1.1.1`; that example is not a promise that
the tag has been published. Do not use root `v` tags for new dotfiles releases.

Go style remains maintained in
[its standalone repository](https://github.com/madflojo/go-style-agent-skill).

## Independent releases

Use a reviewed dotfiles commit when installing the full suite. The active
Release Please workflow still publishes component versions. A repository-wide
release would need a separate migration of the workflow, version files and
installer pin guidance. The steps below describe today's supported behavior.

All bundled skills participate in the Release Please manifest.
Each has its own version, `CHANGELOG.md`, `version.txt`, release PR, and tag
`<skill>-v<version>`. There is no root release package or shared version.
Editor/configuration changes cannot select all skills for release.

Initial versions are `1.1.0` for both fun skills and `1.0.1` for the discovery
and review skills. These are verified original repository releases, not new
dotfiles tags. Historical changelog links still point to their original repos.
Skill frontmatter versions, where present, are informational and unchanged;
the manifest, package version file, and component release tag are authoritative.

`engineering-tribunal`, `material-design-m3`, `diagram-quality`,
`work-follow-up`, `session-analyzer` and `technical-writing` start from an
unreleased development baseline of `0.1.0`. Project Blueprint and Don’t
Overcomplicate Things start at `0.2.0`. New engineering and workflow
skills start at `0.1.0`. For Project Blueprint, Don’t Overcomplicate Things
and the twelve new skills, use `0.0.0` in the manifest and version file
until the first release. The configured initial version sets the first tag
and avoids comparing against a tag that never existed.

After the first release of each development skill, fixes
bump the patch version and features or breaking changes bump the minor
version within `0.x`. Promoting any of these skills to `1.0.0` requires a
deliberate
release-policy change. Their versions do not follow the four imported skills.

Release Please runs on pushes to `main` and supports manual dispatch. It
creates or updates a release PR for each changed skill, with proposed versions
and changelog entries. The bootstrap boundary is the merged import commit
`303626387d238095d18317844469300d77609d5d`; later skill changes remain eligible.
Unrelated repository changes do not select skill packages for release.

Component tag and GitHub Release publication are enabled in both the workflow
input and release configuration. Merging a generated release PR causes the
next successful `main` workflow to publish its component tag and GitHub Release.
Review its version, package paths, notes, and checks before merging, and obtain
owner authorization for the release. Routine maintenance authority to open a
release proposal does not authorize merging or publishing it. Do not publish a
real release as a test. Keep the workflow input and configuration aligned; an
untagged merged release can block subsequent release proposals.

Verify hosted bot-created PR checks before merging a release PR. GitHub can
require maintainer approval to start these runs; no new credentials are
required by this setup. Workflow permissions/settings may need owner action
if GitHub rejects PR creation. Do not weaken checks to bypass this.

Retain the bootstrap boundary until all configured skills have actual dotfiles
release boundaries. Removing it after only one package releases can cause
other packages to scan pre-bootstrap history. Fixture tests cover the partial
release case. Release Please retries use deterministic release PR branches;
do not manually duplicate a release after an ambiguous failure. Inspect PRs,
tags, and releases first. Review a release PR's version, package paths, notes,
and latest checks before merging it.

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
