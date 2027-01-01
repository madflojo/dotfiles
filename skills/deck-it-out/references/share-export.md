# Sharing and export

Run the linked helpers from the installed skill directory. Use a delivery
folder containing only approved audience material. Inspect the HTML source
and bundled files before sharing. Keep private speaker notes and raw
PowerPoint extraction data in separate private storage.

Follow the user's chosen sharing route. Deployment produces a hosted link;
PDF export produces a static file. When the user asks for both, follow both
routes. Stop if the user declines sharing.

## 6A: Deploy to a Live URL (Vercel)

Deploy only with authorization for the destination and exact deck. Check current
account and plan terms before deployment.

**If the user has never deployed before, guide them step by step:**

1. **Check prerequisites.** The helper uses Node.js and npm's `npx`.
   Check for an existing Vercel CLI first. If it is unavailable, confirm
   authorization to use the required dependencies before invoking
   `npx vercel --version`.
2. **Check the account.** Use `vercel whoami` with an installed CLI or
   `npx vercel whoami` with the npx route. If sign-in is needed, direct
   the user to [Vercel](https://vercel.com/signup). Run `vercel login`
   or `npx vercel login` through the same route only when authorized.
   Verify the account with the corresponding `whoami` command.

3. **Deploy** — Run the [deploy script](../scripts/deploy.sh):

   ```bash
   bash scripts/deploy.sh <path-to-presentation>
   ```

   The script accepts either a folder (with index.html) or a single HTML file.

4. **Share the URL** — Tell the user:
   - The live URL (from the script output)
   - That it works on any device — they can text it, Slack it, email it
   - To take it down later: visit <https://vercel.com/dashboard> and delete the
     project

**⚠ Deployment gotchas:**

- **Local images/videos must travel with the HTML.** The deploy script
  auto-detects files referenced via `src="..."` in the HTML and bundles them.
  But if the presentation references files via CSS `background-image` or unusual
  paths, those may be missed. Check assets locally before deploying.
  After authorized deployment, open the URL and verify that images load.
  If any are broken, the safest fix is to
  put the HTML and all its assets into a single folder and deploy the folder
  instead of a standalone HTML file.
- **Prefer folder deployments when the presentation has many assets.** If the
  presentation lives in a folder with images alongside it (e.g.,
  `my-deck/index.html` + `my-deck/logo.png`), deploy the folder directly:
  `bash scripts/deploy.sh ./my-deck/`. This is more reliable than deploying a
  single HTML file because all files in that folder are uploaded. Stage only files
  intended for the audience.
- **Filenames with spaces work but can cause issues.** The script handles spaces
  in filenames, but Vercel URLs encode spaces as `%20`. If possible, avoid
  spaces in image filenames. If the user's images have spaces, the script
  handles it — but if images still break, renaming files to use hyphens instead
  of spaces is the fix.
- **Redeploying updates the same URL.** Running the deploy script again on the
  same presentation overwrites the previous deployment. The URL stays the same —
  no need to share a new link.

## 6B: Export to PDF

This captures each slide as a screenshot and combines them into a PDF. Perfect
for email attachments, embedding in documents, or printing.

**Note:** Animations and interactivity are not preserved — the PDF is a static
snapshot. This is normal and expected; mention it to the user so they're not
surprised.

1. **Run the [export script](../scripts/export-pdf.sh):**

   ```bash
   bash scripts/export-pdf.sh <path-to-html> [output.pdf]
   ```

   If no output path is given, the PDF is saved next to the HTML file.

2. **What happens behind the scenes** (explain briefly to the user):
   - A headless browser opens the presentation at 1920×1080 (standard
     widescreen)
   - It screenshots each slide one by one
   - All screenshots are combined into a single PDF
   - The script needs Playwright (a browser automation tool) — it will install
     automatically if missing

3. **If Playwright installation fails:**
   - The most common issue is Chromium not downloading. Run:
     `npx playwright install chromium`
   - If that fails too, it may be a network/firewall issue. Ask the user to try
     on a different network.

4. **Deliver the PDF** — The script auto-opens it. Tell the user:
   - The file location and size
   - That it works everywhere — email, Slack, Notion, Google Docs, print
   - Animations are replaced by their final visual state (still looks great,
     just static)

**⚠ PDF export gotchas:**

- **First run is slow.** The script installs Playwright and downloads a Chromium
  browser (~150MB) into a temp directory. This happens once per run. Warn the
  user it may take 30-60 seconds the first time — subsequent exports within the
  same session are faster.
- **Slides must use `class="slide"`.** The export script finds slides by
  querying `.slide` elements. If the presentation uses a different class name,
  the script will report "0 slides found" and fail. All presentations generated
  by this skill use `.slide`, so this only matters for externally-created HTML.
- **Local images must be loadable via HTTP.** The script starts a local server
  and loads the HTML through it (so Google Fonts and relative image paths work).
  If images use absolute filesystem paths (e.g., `src="/Users/name/photo.png"`)
  instead of relative paths (e.g., `src="photo.png"`), they won't load.
  Generated presentations always use relative paths, but converted or
  user-provided decks might not — check and fix if needed.
- **Local images appear in the PDF** as long as they are in the same directory
  as (or relative to) the HTML file. The export script serves the HTML's parent
  directory over HTTP, so relative paths like `src="photo.png"` resolve
  correctly — including filenames with spaces. If images still don't appear,
  check: (1) the image files actually exist at the referenced path, (2) the
  paths are relative, not absolute filesystem paths like `/Users/name/photo.png`
  .
- **Large presentations produce large PDFs.** Each slide is captured as a full
  1920×1080 PNG screenshot. An 18-slide deck can produce a ~20MB PDF. If the PDF
  exceeds 10MB, ask the user: _"The PDF is [size]. Would you like me to compress
  it? It'll look slightly less sharp but the file will be much smaller."_ If
  yes, re-run the export with the `--compact` flag:

  ```bash
  bash scripts/export-pdf.sh <path-to-html> [output.pdf] --compact
  ```

  This renders at 1280×720 instead of 1920×1080, typically cutting file size by
  50-70% with minimal visual difference.
