# PR writing

## Title and body rules

- Prefer conventional-commit-style titles such as `feat:`, `fix:`, `docs:`, or
  `refactor:`.
- Keep titles short, concrete, and reviewer-oriented.
- Add a little bit of contextual humor to the PR title or summary, not much,
  just enough that it feels human while still reading cleanly in release notes
  and GitHub history.
- When the change is low-risk, docs-focused, or otherwise light in tone, the
  humorous touch can be more visible.
- Body content should explain outcome, notable changes, validation status, and
  risk.
- Include a brief playful phrase in the summary when the title stays straight,
  or keep the summary mostly straight when the title already carries the wink.
- Do not hide missing tests or known issues behind humor.
- For risky, sensitive, or user-impacting changes, keep the humor understated
  and feel free to skip it entirely if that serves clarity better.

Examples of good lighter-touch titles:

- `docs: add gh skill install guidance without the side quest 🗺️`
- `refactor(ci): trim release wiring before it grows a second head`
- `docs(readme): clarify local setup before the yak gets involved`
- `docs: tune PR copy so release notes keep their tie on`

Examples of good lighter-touch summary lines:

- `Document the new install flow so readers can get to the good part without`
  `spelunking through setup docs.`
- `Tighten the release steps so future updates feel more like a routine and`
  `less like archaeology.`

Examples of when to stay fully straight:

- `fix(auth): handle expired token refresh before retries`
- `security: rotate leaked development credentials`
- `fix(api): preserve webhook signature verification on retries`

Examples of understated humor for serious changes:

- `fix(auth): handle expired token refresh before retries`
  Summary: `Keep token refresh failures from turning login into a trust fall.`
- `security: rotate leaked development credentials`
  Summary: `Replace exposed credentials and close the window before it becomes`
  `a skylight.`

If the wording starts reading like stand-up material, pull it back.
