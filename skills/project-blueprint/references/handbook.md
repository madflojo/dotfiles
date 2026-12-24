# Build a local project handbook

## Contents

- [Prepare the inputs](#prepare-the-inputs)
- [Build and verify](#build-and-verify)
- [Manifest fields](#manifest-fields)
- [Recover a preview](#recover-a-preview)

## Prepare the inputs

Use a Git checkout, Node 26.15 or later in the 26.x line and npm. The tested
versions are Node 26.15.0 and npm 11.21.3. The builder validates CALM 1.3
with CALM CLI 1.74.4 and renders local HTML with Eleventy 3.1.8.

Start at the project root. Review the manifest before running the builder.
Include only files safe to share. Draft mode can read ignored files that the
manifest selects. Set `SKILL` to the absolute path of the directory containing
this skill's `SKILL.md`. Set `OUT` to a new output path with an existing
parent, preferably outside the checkout. Confirm both variables are set
before running the commands.

For example, suppose the project has a product requirements document at
`docs/intent.md` and a proposed service model at `architecture/orders.calm.json`.
Save this JSON as `architecture/handbook.json`. All three paths are relative
to the checkout root. Include additional files that local links depend on.

```json
{
  "title": "Order processing",
  "documents": ["docs/intent.md"],
  "snapshots": [
    {
      "source": "architecture/orders.calm.json",
      "level": 2,
      "state": "proposed"
    }
  ]
}
```

## Build and verify

1. Install the locked dependencies in the skill's scripts directory. The
   subshell returns you to the checkout root. Stop if installation fails.

   ```sh
   (cd "$SKILL/scripts" && npm ci)
   ```

2. Preview working files, including uncommitted edits. Before the first commit,
   the page labels its base revision `unborn`.

   ```sh
   node "$SKILL/scripts/build.mjs" . architecture/handbook.json "$OUT" --draft
   ```

3. Run `readlink "$OUT"` before and after reading `$OUT.status.json`.
   Confirm that the JSON field `status` is `ready` and that both link targets
   match the JSON field `generation`. Open `$OUT/index.html` and check the
   title, draft label, links and proposed model. A successful build cannot
   establish approval or deployment.

4. To verify committed inputs, first confirm the manifest and all selected
   files exist in the intended commit. Omit `--draft` to read Git blobs from
   HEAD. Use `--revision=COMMIT` instead to select another commit. These modes
   share the same output path and replace the preview on success.

   ```sh
   node "$SKILL/scripts/build.mjs" . architecture/handbook.json "$OUT"
   ```

5. Repeat the page and generation checks. Expect `draft` to be false and
   `revision` to match the selected commit. On a stale digest, compare the
   changed bytes with the review or observation. Obtain the required approval
   or evidence before updating digests. Fix the source and rerun the affected
   build. If it fails, [check the preview state](#recover-a-preview).

## Manifest fields

Supply `title`, `documents` and at least one snapshot. A project-context
decorator and timeline are optional. The builder checks their additional
requirements when you include them.

| Manifest field | Meaning |
| --- | --- |
| `title` | Handbook title. |
| `documents` | Markdown paths relative to the checkout. Include the PRD and relevant proposals, decisions, guides, specs and runbooks. |
| `snapshots` | Objects with `source` (a `.calm.json` path), `level` (1, 2 or 3), and `state` (`source-inspected`, `proposed` or `approved`). An optional `detail` points from the CALM file to an authored page or section. An approved snapshot needs `decision`, the checkout-relative accepted decision path. |
| `context` | Project-context decorator JSON relative to the checkout. Its target and source links are relative to the decorator. |
| `reviewedContextDigest`, `reviewedContextSources` | SHA-256 of the reviewed decorator and a map of every cited Markdown source and verification path to its SHA-256. Required for committed builds with project context. A draft can omit both and displays that the context is unreviewed. A recorded review must still match. |
| `timeline` | Optional CALM timeline JSON path. Add `environment`, `scope`, and an `observations` map. Each dated moment needs `observations[unique-id]` with `evidence` (Markdown path and fragment relative to the timeline), `snapshotDigest`, `evidenceDigest` (SHA-256 of the selected Markdown file), `environment`, `scope`, and `effectiveDate`. Bind these fields only after checking the record against the timeline and actual scope. |
| `assets` | Optional allowlist of PNG, JPG, JPEG, GIF, WebP and AVIF images. |
| `sourceFiles` | Optional allowlist of text files rendered as escaped source with line anchors. |
| `aliases` | Optional map from legacy Docify Markdown paths to selected CALM sources. |

For a snapshot marked `approved`, include the decision in `documents`.
Use `status: accepted` and an `approved-snapshots` YAML map of checkout-relative
CALM paths to SHA-256 digests in an accepted decision's front matter. A
single-snapshot decision can use the scalar `approved-snapshot-sha256`. Link
each CALM file from the body using a relative Markdown link, and record the
authorized person's decision and its scope. Digests identify the exact bytes
that reviewers assessed.

If you use a timeline, list dated observations in chronological order through
`current-moment`. Put undated plans after them. For each moment that uses an
approved snapshot, include its decision in `adrs`, even for a planned moment.
Resolve those links relative to the timeline. Match each observation's
environment and scope to the manifest and its effective date to `valid-from`.

Check `$OUT/routes.json` for generated paths. The renderer adds a section
prefix to the source path. For example, `docs/intent.md` becomes
`docs/docs/intent/index.html`. Use the source path in Markdown links.

The renderer escapes raw HTML. Links resolve through allowlisted
source paths and rendered anchors. HTTP(S) and email links remain hyperlinks.
Use checkout-relative paths with forward slashes. Names may include Unicode
letters, digits, combining marks, underscores, hyphens, spaces and periods.
Start each component with a letter, digit, underscore, hyphen or period.
Hidden paths such as `.github/workflows/check.yml` and `.editorconfig` are
allowed. Git metadata and traversal components are excluded. Inspect the generated
site before sharing it.

The renderer supports local CALM 1.3 detailed architecture links between
selected snapshots. This version does not support external model resolvers,
required patterns or external control references.

## Recover a preview

The preview link selects the active generation. Its sibling
`$OUT.status.json` reports the build state. The builder prepares the
new pages and their ready record in one directory. Switching the preview
link makes both available together. Treat the status file as read-only.

- **Ready.** Compare `generation` with `readlink "$OUT"`. Check the link
  again after reading the status. If the link changed, repeat the check.
  Confirm the revision and draft mode before using or sharing the preview.
- **Building or temporarily unavailable status.** A build may still be
  running. Just before the switch, the status link points to a record that
  becomes readable with the new pages. A previous preview can still be
  visible. Wait for confirmation before using the result.
- **Stale or failed.** The builder kept the previous preview or had no
  preview to retain. Correct the reported problem and retry.
- **Publishing.** Older versions could leave an interrupted publication
  record. Preserve both directories. When the link matches the previous
  or candidate generation, retrying restores the previous selection first.
  A null previous generation means the original output was absent.

Cleanup warnings identify remaining paths. They do not change the build
result. Temporary directories can contain copies of source files.

1. Confirm the directory belongs to a previous Blueprint build. Its name
   alone cannot establish ownership. If ownership is uncertain, preserve the
   path and use a fresh output location. Never remove unrelated files or links.
   For a confirmed Blueprint lock, verify the previous builder exited and
   no build is running before removing its leftover `$OUT.lock` directory.
2. After an interruption, retry at the same path if the status is still
   `building` or its link points to an unavailable ready record. Leave the
   status link in place. The builder checks it before retrying.
3. If the preview destination is missing, a ready record disagrees with a
   stable link, or the builder rejects a path, preserve the files for
   inspection. Build at a fresh output path.
4. Verify the ready generation matches the link before cleaning up old
   outputs or reported temporary paths.
