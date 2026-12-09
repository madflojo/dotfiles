# PR writing

## Contents

- [Title and body rules](#title-and-body-rules)
- [Explain complex changes visually](#explain-complex-changes-visually)
- [Show concrete evidence](#show-concrete-evidence)
- [Describe impact and recovery](#describe-impact-and-recovery)

## Title and body rules

- Follow the repository's PR template and the user's requested structure.
  Use repository terminology; consult `GLOSSARY.md` when present.
- Lead with what changed and why it matters. Keep the description aligned with
  the final implementation rather than the history of the work.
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

## Explain complex changes visually

For complex PRs, favor a diagram when it helps reviewers trace component
interactions, data flow, state transitions, or ownership boundaries. Keep a
short prose explanation of the behavior and rationale beside it. Simple PRs
can use prose alone; do not add a diagram merely to fill a template.

Choose the smallest view that explains the change:

- Mermaid sequence or flow diagram for interactions, ordering, or data flow.
- State diagram for lifecycle transitions and recovery paths.
- Call tree or pseudocode for local control flow.
- Shallow file/component tree for responsibility or ownership changes.
- Focused diff sketch when the existing shape is familiar and the change matters.

Show only relevant participants, steps, and boundaries. Match the inspected
implementation, including asynchronous work and failure paths when material;
do not imply synchronous completion or guarantees the code does not provide.
Label conceptual sketches as illustrative when they omit implementation detail.
Keep unknown participants, routes, and ordering explicit instead of inventing
them to complete the picture.

For example, explain why processing moves off the request path, then show the
boundary without implying that accepting a job means processing has finished:

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Queue
    participant Worker
    Client->>API: Submit job
    API->>Queue: Enqueue job
    Queue-->>API: Accept job
    API-->>Client: Return job ID
    Worker->>Queue: Claim job
    Queue-->>Worker: Deliver job
    Worker->>Worker: Process job
```

Adapt examples to the actual change and check the rendered diagram before
publication. If rendering cannot be checked, disclose that gap in the handoff.

## Show concrete evidence

Use before/after evidence when it demonstrates the changed behavior: actual
regression results, representative command output, or screenshots for visual
changes. Identify the check and observed result. Keep output short and relevant.

Separate executed checks from planned checks, missing evidence, and illustrative
pseudocode. Never invent a failing baseline run or present a conceptual test as
execution evidence. When only the post-change check ran, say so. For documentation
or behavior-preserving changes, report the relevant checks without manufacturing
a failure. Screenshots show appearance; they do not alone establish interaction
or accessibility correctness.

## Describe impact and recovery

For material risks, name the affected users, consumers, systems, or data and
the likely consequence. Explain whether recovery is straightforward, requires
coordination or restoration, or leaves irreversible effects. Distinguish
reverting code from restoring deleted data or undoing external actions.

Include relevant rollout constraints, recovery prerequisites, and untested
recovery assumptions. Keep this proportional to the change; avoid speculative
inventories, unexplained risk labels, or mandatory sections for trivial edits.
