# The small toolbelt

[Required skills](../required-skills.json) lists source directories or
GitHub repositories and exact skill names. Ownership and loading are
independent. Add Go Style when working on Go. For a minimal setup, install
only the task-specific packages you need. The full profile starts with
`required`, then adds tools from `onDemand` for the work you do.

## Set up or refresh

1. For a new machine, follow the [README setup](../README.md#set-up-a-new-machine).
   For a full profile, install the shared AGENTS files from the same dotfiles
   revision. Clone [caveman](https://github.com/JuliusBrussee/caveman) separately
   and run `git checkout --detach REVIEWED_CAVEMAN_SHA` in its checkout, replacing
   the placeholder with the reviewed commit. Set `CAVEMAN_REPO` to that checkout's
   absolute path. The manifest selects packages. Record both source SHAs.
2. Stage each whole package in a fresh directory. From the dotfiles root,
   with STAGE set to a new absolute directory and CAVEMAN_REPO to a
   reviewed upstream checkout, use Node 22+ and GitHub CLI with skill support.
   Run the block as a POSIX sh script with both variables exported.

   ```sh
   [ -n "$STAGE" ] && [ -n "$CAVEMAN_REPO" ] || exit 1
   list="require('./required-skills.json').required['./skills']"
   names=$(node -p "$list.join(' ')") || exit 1
   [ -n "$names" ] || exit 1
   for name in $names
   do
     gh skill install . "$name" --from-local --dir "$STAGE" || exit 1
   done
   gh skill install "$CAVEMAN_REPO" caveman --from-local --dir "$STAGE"
   ```

3. Compare staged packages, including references and scripts, with the
   active installation. Back up existing packages and check for duplicate
   skill names. From the dotfiles checkout, use the same sources to install
   the full profile for Codex. Keep `CAVEMAN_REPO` exported. This block is
   for a fresh profile. For a refresh, back up the changed packages and use
   the same install command with `--force` only for each approved replacement.

   ```sh
   sh <<'PROFILE_INSTALL'
   [ -n "$CAVEMAN_REPO" ] || exit 1
   list="require('./required-skills.json').required['./skills']"
   names=$(node -p "$list.join(' ')") || exit 1
   [ -n "$names" ] || exit 1
   for name in $names
   do
     gh skill install . "$name" \
       --from-local --agent codex --scope user || exit 1
   done
   gh skill install "$CAVEMAN_REPO" caveman \
     --from-local --agent codex --scope user || exit 1
   gh skill list --agent codex --scope user
   PROFILE_INSTALL
   ```

   Check the listed names against the `required` groups, including caveman.
   In a fresh Codex session, ask it to use `learn-this-project` for one repo and
   confirm it found the installed skill. If verification fails, restore the
   previous packages and matching instructions together.
4. Add `onDemand` packages by activity. Install
   [Frontend Slides](../skills/frontend-slides/UPSTREAM.md) from dotfiles by
   selecting its skill name. Check for an existing copy before replacing it.
   Keep `compare` for explicit
   [paired trials](../skills/once-bitten/references/dual-use.md).
   `reserve` records alternatives outside the default setup. No section
   authorizes removal. Keep private editorial guidance separate.

Keep private sources in an ignored `.local/required-skills.json` in the
main checkout. Use the same group and source layout. Resolve local source
paths relative to the checkout root. Check that Git ignores the file
before writing it. Consult it separately for authorized local setup.
The shared staging example reads only the public required group.
Never copy private entries into shared instructions or release artifacts.

## Match skills to work

| Work | Start with | Add when needed |
| --- | --- | --- |
| Understand a repo | Learn This Project | Baseline audit for setup gaps |
| Design | Project Blueprint | Decision, NFR and concurrency guidance |
| Investigate a failure | Bug Detective | Once Bitten for safe recovery |
| Retire an interface | Bye Bye, Legacy | Blueprint for shared contracts |
| Automate a check | Should I Script It? | Validate with Code for a trial |
| Implement | Behavioral Testing | Go Style or frontend design |
| Review | Review This | Tribunal at [review gates](../AGENTS-review.md) |
| Deliver | Commit, PR and follow-up skills | Project maintenance tools |
| Explain technical work | Technical Writing, Diagram Quality | Mermaid |
| Write a general update or brief | Say It Plainly (trial) | Slide copy |
| UI | Material Design | Accessibility, UX copy and Playwright |
| Operate | Non-functional requirements | Telemetry, Redis or Postgres |
| Improve | Session Analyzer, Once Bitten | Paired trials |

[Say It Plainly](../skills/say-it-plainly/SKILL.md) is part of the full
profile for general prose. Use it when the output fits its description.
Keep personal voice and local writing defaults in the optional trusted
`local-enchantments` mechanism described in [AGENTS.md](../AGENTS.md).

For implementation, start with the
[Write it right](../skills/dont-overcomplicate-things/references/write-it-right.md).
Follow a section when ownership, failure, compatibility, or cost can change
the implementation. For public entrypoint
changes, check [wiring and discovery](../skills/behavioral-testing/references/entrypoints.md).

Keep external tools available for specialized checks. A minimal install
loses automatic discovery of those checks and the comparison workflows.
It also omits marketing, contract and reporting templates. Verify actual
coverage on representative tasks before retiring anything.

### Observability

Use OpenTelemetry to instrument an operation. Check errors, latency and
trace context at the service boundary. Use label strategy to bound
cardinality. Build the panel with dashboarding and PromQL. When a chart
looks wrong, trace one known request through export, labels, query and
panel. Use the cardinality troubleshooter for unexpected series growth
and application observability for supported Grafana Cloud views.
Keep collector provisioning, incident management and load testing in
reserve until the task requires them.

### Visual communication

Keep Diagram Quality responsible for what a picture communicates.
When enriching it, separate diagram choice and layout from Mermaid
syntax and rendering. Preserve direction, failure paths and the meaning
of line styles. Test a rendered example at its actual reading size.
Diagram Design and Mermaid Diagrams are candidates for consolidation into
the diagram workflow. Keep their current catalog routes until the bundled
skill covers their distinct layout and syntax tasks. For slide decks, use
the maintained [Frontend Slides package](../skills/frontend-slides/UPSTREAM.md).

Use Playwright CLI as a tool-specific reference. Compare any proposed local
copy on freshness, supported commands, and maintenance before choosing it.
For general skill authoring, use Skill Creator. Grafana Skill Authoring is a
reserve reference for Grafana's Tessl rubric and contributor checks.

## Choose how to maintain a skill

- **Use upstream.** Prefer active maintainers, issue response, regular
  fixes and compatibility with the harness. Keep local conventions in an
  optional environment skill pointed to by the user's local instructions.
- **Maintain a copy.** For valuable guidance with little upstream support,
  verify reuse terms, retain attribution and record source, revision,
  owner and when to revisit. Skip copies nobody will maintain.
- **Customize.** When judgment or workflow differs, preserve attribution
  and applicable license terms. Write a test for the difference. Compare
  decisions on real work before replacing a working skill.

Use standard-library Go for portable skill helpers, and keep JSON cases
and Node tests in the existing repository harness.
Use shell for short command sequences. Reuse an existing tool
before adding a language, runtime dependency or service.

## Bots and events

Treat a bot as a session with a job and a trigger. Specify the event,
owner, permitted action, completion evidence and recovery after a missed
notification. Keep direct calls available. Use a schedule for genuinely
time-based work or reconciliation when delivery can fail. A notification
can wake a session. It cannot grant permission to act.

## Test a route

From the repository root, run `npm ci` to install the test dependencies.
Then run `node --test scripts/route-probes.test.mjs`.
The probes compare prompt vocabulary with each required local description
before its first capitalized Skip clause. Two shared words are the minimum.
A tie exposes a collision. The unrelated prompts should have no match.

This is a smoke test for wording. Confirm changes in fresh sessions with
unseen requests. Inspect the visible catalog and actual reads separately.
Check task results and missed duties before comparing tokens. Include
a no-skill control when measuring improvement. Keep plugins, hooks and
model settings consistent within a comparison.

Each bundled skill keeps its cases in its own `evals/` directory. Use the
[required-skill index](../evals/required-skills.json) to locate coverage and
the [activity cases](../evals/engineering-activities.json) for cross-suite trials.
The suite tests verify that every required skill has a case.
Send only the prompt and shared instruction. Record which files the agent
requested and score its answer against the expectation independently. Use
fresh cases before drawing conclusions about transfer to unfamiliar tasks.

## Coding guidance sources

The ownership, capability and verification guidance draws on the
[Blood skill and references](https://github.com/anomalyco/blood/tree/28be0190c321b4931529a9ff4384b8f5f8667dcd/skills/blood).
The guidance uses local language conventions and tooling.
