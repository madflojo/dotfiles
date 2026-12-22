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
| `reviewedContextDigest`, `reviewedContextSources` | SHA-256 of the reviewed decorator and a map of every cited canonical Markdown path to its SHA-256. Required for committed builds with project context. A draft can omit both and displays that the context is unreviewed. A recorded review must still match. |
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
Use forward slashes in local paths. This renderer supports CALM 1.3 local
detailed architecture links between selected snapshots. External model
resolvers, required patterns, and external control references are outside the v1
build contract.

A failed build keeps the previous preview available and marks it stale in the
command output and sibling `<output>.status.json`. Fix the reported issue and
rerun. An output lock prevents overlapping builds. An interrupted attempt can
leave a `building` status and its sibling `<output>.lock` directory. Confirm the
process has exited before removing the lock and retrying. A `ready` sidecar
names the generation the preview symlink should expose. Previous generated
directories remain available alongside that symlink. Keep its current
destination when cleaning these up.
