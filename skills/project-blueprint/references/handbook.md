# Build a local project handbook

Use Git and Node 26.15 or later in the Node 26 line. The toolchain was tested
with Node 26.15.0 and npm 11.21.3. Run `npm ci` in the skill's `scripts/`
directory to install the locked dependencies. The pipeline uses CALM CLI 1.74.4,
CALM 1.3, and Eleventy 3.1.8.

Start in the adopting project's Git root. Draft the first PRD and at least one
CALM snapshot, then create a manifest selecting those files. Run
`node <skill>/scripts/build.mjs <checkout-root> <manifest.json> <output> --draft`.
A draft works before the first commit and labels that state as `unborn`. Choose
a new output path with an existing parent, preferably outside the checkout, and
open `<output>/index.html` in a browser. The default reads committed Git blobs
at HEAD, including the manifest. Use `--revision=COMMIT` for another revision.
Draft output records the base revision and input digest.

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

Use `status: accepted` and an `approved-snapshots` YAML map of checkout-relative
CALM paths to SHA-256 digests in an accepted decision's front matter. A
single-snapshot decision can use the scalar `approved-snapshot-sha256`. Link
each CALM file from the body using a relative Markdown link, and record the
accountable human's disposition and scope. Include the approved target's
decision in `adrs` whether or not the moment is dated. Check effective dates,
rollout scope, evidence, and decision applicability before building. Digests
bind the bytes that reviewers assessed.

The renderer assigns routes under `docs/`, `architecture/` and `sources/`. It
treats Markdown as data and escapes raw HTML. Links resolve through allowlisted
source paths and rendered anchors. HTTP(S) and email links remain hyperlinks.
Use checkout-relative paths with forward slashes. Names may include Unicode
letters, digits, combining marks, underscores, hyphens, spaces and periods.
Start each component with a letter, digit, underscore, hyphen or period.
Hidden paths such as `.github/workflows/check.yml` and `.editorconfig` are
allowed. Git metadata and traversal components are excluded. Review the
manifest before building. Drafts can include explicitly selected ignored files.
Keep credentials and private inputs out of the manifest. Inspect the generated
site before sharing it.
This renderer supports CALM 1.3 local
detailed architecture links between selected snapshots. External model
resolvers, required patterns, and external control references are outside the v1
build contract.

## Recover a preview

The preview link selects the active generation. Its sibling
`<output>.status.json` reports the build state. The builder prepares the
new pages and their ready record in one directory. Switching the preview
link makes both available together. Treat the status file as read-only.

- **Ready.** Compare `generation` with `readlink <output>`. Check the link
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
   no build is running before removing its leftover `<output>.lock` directory.
2. After an interruption, retry at the same path if the status is still
   `building` or its link points to an unavailable ready record. Leave the
   status link in place. The builder checks it before retrying.
3. If the preview destination is missing, a ready record disagrees with a
   stable link, or the builder rejects a path, preserve the files for
   inspection. Build at a fresh output path.
4. Verify the ready generation matches the link before cleaning up old
   outputs or reported temporary paths.
