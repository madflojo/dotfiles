---
name: deck-it-out
description: >-
  Create, convert, or enhance standalone HTML slide decks. Use for talks,
  pitches, teaching decks, or PowerPoint conversion when visual design and
  layout are part of the task.
---

# Deck It Out

Create zero-dependency, animation-rich HTML presentations that run entirely in
the browser.

## Core Principles

1. **Zero Dependencies** — Single HTML files with inline CSS/JS. No npm, no
   build tools.
2. **Show, Don't Tell** — Generate visual previews, not abstract choices. People
   discover what they want by seeing it.
3. **Distinctive Design** — No generic "AI slop." Every presentation must feel
   custom-crafted.
4. **Progressive Disclosure** — Read lightweight style indexes first. For bold
   templates, use small preview cards for style previews and load the full
   `design.md` only after the user picks that template.
5. **Fixed 16:9 Stage (NON-NEGOTIABLE)** — Every deck uses a 1920×1080 slide
   canvas scaled as a whole to the viewport. Slides must stay 16:9 on every
   screen, including phones. Do not reflow slide content to fit the device.

## Design Aesthetics

You tend to converge toward generic, "on distribution" outputs. In frontend
design, this creates what users call the "AI slop" aesthetic. Avoid this: make
creative, distinctive frontends that surprise and delight.

Focus on:

- Typography: Choose fonts that are beautiful, unique, and interesting. Avoid
  generic fonts like Arial and Inter; opt instead for distinctive choices that
  elevate the frontend's aesthetics.
- Color & Theme: Commit to a cohesive aesthetic. Use CSS variables for
  consistency. Dominant colors with sharp accents outperform timid,
  evenly-distributed palettes. Draw from IDE themes and cultural aesthetics for
  inspiration.
- Motion: Use animations for effects and micro-interactions. Prioritize CSS-only
  solutions for HTML. Use Motion library for React when available. Focus on
  high-impact moments: one well-orchestrated page load with staggered reveals
  (animation-delay) creates more delight than scattered micro-interactions.
- Backgrounds: Create atmosphere and depth rather than defaulting to solid
  colors. Layer CSS gradients, use geometric patterns, or add contextual effects
  that match the overall aesthetic.

Avoid generic AI-generated aesthetics:

- Overused font families (Inter, Roboto, Arial, system fonts)
- Cliched color schemes (particularly purple gradients on white backgrounds)
- Predictable layouts and component patterns
- Cookie-cutter design that lacks context-specific character

Interpret creatively and make unexpected choices that feel genuinely designed
for the context. Vary between light and dark themes, different fonts, different
aesthetics. You still tend to converge on common choices (Space Grotesk, for
example) across generations. Avoid this: it is critical that you think outside
the box!

## Fixed Stage Rules

These invariants apply to EVERY slide in EVERY presentation:

- Every deck has a viewport wrapper that fills the browser window.
- Every slide is authored inside a fixed 1920×1080 stage.
- The stage scales uniformly to fit the viewport. It may letterbox/pillarbox; it
  must not re-layout content.
- Do not use responsive breakpoints to rearrange slide content for phones.
- Use fixed internal slide measurements at the 1920×1080 design size.
- Slide visibility must be controlled by `.active` / `.visible` using
  `visibility`, `opacity`, and `pointer-events` from `viewport-base.css`. Do
  not use `display: none` / `display: block` for slide switching; later layout
  classes such as `.slide-content { display: flex; }` can override them and make
  every slide visible at once.
- Use `clamp()` only for non-slide UI outside the stage, or for small fallback
  previews where a full stage is impractical.
- Include `prefers-reduced-motion` support
- Never negate CSS functions directly (`-clamp()`, `-min()`, `-max()` are
  silently ignored) — use `calc(-1 * clamp(...))` instead

**When generating, read `viewport-base.css` and include its full contents in
every presentation.**

### Content Density Modes

Ask the user whether this is primarily a reading deck or a speaking deck, then
design around that answer:

- **Low density / speaker-led.** For talks or live explanation, use one
  idea per slide, large type, generous space, and 1–3 bullets. Add slides
  when needed.
- **High density / reading-first.** For reports or async review, use
  self-contained slides with structured grids, tables, or annotations.
  Fit 4–8 bullets or 4–6 cards only when readable.

Baseline limits still apply: no scrolling, no overflow, no overlapping panels,
and no text below comfortable reading size. If content exceeds the selected
density mode, split it into more slides instead of shrinking until it becomes
cramped.

---

## Phase 0: Detect Mode

Determine what the user wants:

- **Mode A: New Presentation** — Create from scratch. Go to Phase 1.
- **Mode B: PPT Conversion** — Convert a .pptx file. Go to Phase 4.
- **Mode C: Enhancement** — Improve an existing HTML presentation. Read it,
  understand it, enhance. **Follow Mode C modification rules below.**

### Mode C: Modification Rules

When enhancing existing presentations, fixed-stage fitting is the biggest risk:

1. **Before adding content:** Count existing elements, check against density
   limits
2. **Adding images:** Fit them inside the 1920×1080 slide canvas. If slide
   already has max content, split into two slides
3. **Adding text:** Max 4-6 bullets per slide. Exceeds limits? Split into
   continuation slides
4. **After ANY modification, verify:** the slide stage remains 16:9, no text
   overflows its card, no panels overlap, and screenshots look correct at
   1280×720 plus one phone viewport
5. **Proactively reorganize:** If modifications will cause overflow,
   automatically split content and inform the user. Don't wait to be asked

**When adding images to existing slides:** Move image to a new slide or reduce
other content first. Never add images without checking if existing content
already fills the 1920×1080 slide stage.

---

## Phase 1: Content Discovery (New Presentations)

Use the brief for answers it already supplies. Ask only the missing questions,
together. If the current environment provides a native structured-question UI,
use it; otherwise ask in one concise message with clearly numbered choices:

**Question 1 — Purpose** (header: "Purpose"):
What is this presentation for? Options: Pitch deck / Teaching-Tutorial /
Conference talk / Internal presentation

**Question 2 — Length** (header: "Length"):
Approximately how many slides? Options: Short 5-10 / Medium 10-20 / Long 20+

**Question 3 — Content** (header: "Content"):
Do you have content ready? Options: All content ready / Rough notes / Topic only

**Question 4 — Density** (header: "Density"):
How dense should the deck feel? Options:

- "Low density / speaker-led" — Big ideas, fewer words, more visual breathing
  room
- "High density / reading-first" — More self-contained detail for async reading

**Do not ask about inline editing during Phase 1.** Users should not have to
choose editing behavior before seeing a draft. Inline editing is a post-draft
affordance: include it by default unless the user explicitly asks for a
locked/export-only file.

Remember the user's density choice. It affects slide count, typography scale,
amount of text per slide, layout density, and whether to favor cinematic
presenter slides or self-contained reading slides.

If user has content, ask them to share it.

### Step 1.2: Image Evaluation (if images provided)

If user selected "No images" → skip to Phase 2.

If user provides an image folder:

1. **Scan** — List all image files (.png, .jpg, .svg, .webp, etc.)
2. **Inspect each image** — Use the agent's available image-understanding
   capability. If image reading is unavailable, use filenames/metadata and ask
   the user to clarify only when needed
3. **Evaluate** — For each: what it shows, USABLE or NOT USABLE (with reason),
   what concept it represents, dominant colors
4. **Co-design the outline** — Curated images inform slide structure alongside
   text. This is NOT "plan slides then add images" — design around both from the
   start (e.g., 3 screenshots → 3 feature slides, 1 logo → title/closing slide)
5. **Confirm the outline** using the same structured-question mechanism when
   available: "Does this slide outline and image selection look right?" Options:
   Looks good / Adjust images / Adjust outline

**Logo in previews:** If a usable logo was identified, embed it (base64) into
each style preview in Phase 2 — the user sees their brand styled three different
ways.

---

## Phase 2: Style Discovery

For a new deck or conversion that needs style selection, follow
[style discovery](references/style-previews.md). Show three distinct
single-slide previews by default. Shortlist from compact style indexes
and load only the selected template's full design guide. An existing
deck edit usually keeps its current design.

---

## Phase 3: Generate Presentation

Generate the full presentation using content from Phase 1 (text, or text +
curated images) and style from Phase 2.

If images were provided, the slide outline already incorporates them from Step
1.2. If not, CSS-generated visuals (gradients, shapes, patterns) provide visual
interest — this is a fully supported first-class path.

Apply the user's density choice throughout the deck:

- **Low density / speaker-led:** Use more slides with fewer ideas per slide.
  Favor large headings, short phrases, visual metaphors, section beats,
  quote/statement slides, and presenter-friendly pacing.
- **High density / reading-first:** Make slides more self-contained. Use
  structured grids, comparison tables, annotated diagrams, captions, and concise
  explanatory copy. Keep hierarchy strong so it feels designed, not like a
  document pasted onto slides.

If the user's stated needs are mixed, choose the closer of the two modes instead
of inventing a middle option: live audience persuasion defaults low-density;
async circulation or detailed review defaults high-density.

Never let high density become visual clutter. If a high-density slide starts to
overflow, split it or redesign it into a clearer structure.

If the user selected a bold template from `bold-template-pack`, read that one
template's full `design.md` before generating. Do not read the other bold
templates. Treat `design.md` as the design recipe:

- Preserve its fonts, palette, decorative vocabulary, spacing rhythm, and
  component grammar.
- Generate the final deck as a fixed 1920×1080 stage scaled uniformly to the
  viewport, regardless of whether the source template originally used
  `deck-stage.js` or viewport-fluid CSS.
- Treat viewport-fluid values in `design.md` as design proportions to translate
  into 1920×1080 stage coordinates. Do not keep them as live viewport reflow
  rules in the final deck.
- Keep the output as a single self-contained HTML file.
- Do not copy demo slide content or mimic the source template too literally.
- Use `template.html` only as a last-resort implementation reference for the
  selected template.
- After generating, verify both content overflow and panel overlap in rendered
  browser screenshots. `scrollHeight` checks alone are not enough because grid
  panels can visually cover each other.

If the user selected a self-generated custom wildcard, treat that preview's CSS
and layout as the design recipe:

- Preserve its fonts, palette, decorative vocabulary, spacing rhythm, grid
  logic, and component grammar.
- Expand the same visual system across the full deck. Do not switch to a preset
  or bold template after the user has chosen the custom direction.
- Design any missing slide layouts from that system rather than importing
  patterns from another style.
- Keep the output fixed-stage, single-file, and visually verified like every
  other deck.

**Before generating, read these supporting files:**

- [html-template.md](html-template.md) — HTML architecture and JS features
- [viewport-base.css](viewport-base.css) — Mandatory CSS (include in full)
- [animation-patterns.md](animation-patterns.md) — Animation reference for the
  chosen feeling

**Key requirements:**

- Single self-contained HTML file, all CSS/JS inline
- Include the FULL contents of viewport-base.css in the `<style>` block
- Use fonts from Fontshare or Google Fonts — never system fonts
- Add detailed comments explaining each section
- Every section needs a clear `/* === SECTION NAME === */` comment block

---

## Phase 4: PPT Conversion

When converting PowerPoint files:

1. **Extract content.** Use Python 3 with the optional `python-pptx`
   dependency available. Set `SKILL_DIR` to the installed skill directory.
   Extract to a private scratch directory outside the delivery folder:

   ```sh
   python3 "$SKILL_DIR/scripts/extract-pptx.py" "$PPTX_PATH" "$SCRATCH_DIR"
   ```

2. **Confirm with the user.** Present extracted slide titles, content
   summaries and image counts.
3. **Choose a style.** Follow Phase 2.
4. **Generate HTML.** Preserve public slide text, images and order. Include
   only speaker notes explicitly approved for the audience. Keep other
   notes out of shared HTML, including comments and embedded data, PDFs
   and deploy bundles. If requested and authorized, preserve private
   notes in a separate private output.
5. **Verify the delivery source.** Inspect the final HTML and every file
   intended for delivery. Confirm the public material is present and
   private notes and raw extraction JSON are absent.

---

## Phase 5: Delivery

1. **Clean up** — Remove only the previews created for this task under
   `.deck-it-out/slide-previews/`
2. **Open** — Use an available local browser opener or give the user the file
   path.
3. **Summarize** — Tell the user:
   - File location, style name, slide count
   - Navigation: Arrow keys, Space, swipe/tap if enabled
   - How to customize: `:root` CSS variables for colors, font link for
     typography, `.reveal` class for animations
   - Inline text editing is available: Hover top-left corner or press E to enter
     edit mode, click any text to edit, Ctrl+S to save
   - Offer the natural post-draft actions: ask for revisions, edit text directly
     in the browser, or export/share

---

## Phase 6: Share & Export (Optional)

When the user chooses deployment or PDF export, open
[sharing and export](references/share-export.md) for the matching route.

---

## Supporting Files

- [Style discovery](references/style-previews.md) routes to preset and bold
  preview resources.
- [HTML template](html-template.md), [fixed-stage CSS](viewport-base.css),
  and [animation patterns](animation-patterns.md) support deck generation.
- [PowerPoint extractor](scripts/extract-pptx.py) supplies conversion data.
- [Sharing and export](references/share-export.md) covers deployment and PDF.
