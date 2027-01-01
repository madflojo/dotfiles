# Copy, check and stage a bot

- [Choose the smallest setup](#choose-the-smallest-setup)
- [Group the crew](#group-the-crew)
- [Inspect package inputs](#inspect-package-inputs)
- [Rehearse a fresh copy](#rehearse-a-fresh-copy)
- [Verify discovery and authority](#verify-discovery-and-authority)

## Choose the smallest setup

- **One ordinary assignment:** use its [handoff](../assets/HANDOFF.md). A one-off
  session needs no standing role, trigger or roster.
- **One bespoke bot:** copy `assets/bots/custom` from this skill to
  `bots/<role-id>` in an approved authoring workspace. Fill its role card and
  session brief. The empty required group works with the selected tools
  it already has. Give the bot an event source it owns and a private
  route to its human. A crew mission is optional.
- **Engineering crew or mixed crew:** copy the [mission](../assets/MISSION.md),
  [handoff](../assets/HANDOFF.md) and the needed directories from `assets/bots/`.
  Start with `lead` and add `engineering`, `review` and `research` as
  needed. Add `ci` and `dependencies` when there is recurring work. For a
  bespoke specialist, copy `custom` under its stable role ID, assign it one
  distinct outcome and name it in the mission. The lead keeps one private
  roster and uses the same handoff for standard and custom roles.

For each copied manifest adjust the relative source key to the approved
shared skill directory. Paths resolve relative to the manifest's directory.
Keep `./skills` for role-private packages, each with its own `SKILL.md`.
Keep standalone role-owned executables in `scripts/` beside `skills/`.
The role brief names the staged helper path and input contract. Leave both
directories absent until a real capability needs them. For a recurring bot
only, add optional [wake design notes](identity-and-events.md#describe-optional-recurring-wakes).

## Group the crew

For authorized crew setup, the lead uses a native group or section when the
harness supports it. Use one accountable setup owner. The private roster
remains the source for standing assignments and verified routes. Group
membership grants no authority and does not establish message delivery.

1. Resolve the lead and all standing members, including custom roles, to
   stable session IDs in the approved project and harness. Read the existing
   group and membership. Check the private roster for the verified crew
   group ID and pending changes. Titles are labels and may collide.
2. Reuse the verified group. Create one only when the lead is authorized
   and current readback establishes that the crew has no group and no pending
   create. Add only missing verified members. Record a pending create or move
   in the private roster before attempting it. Preserve unrelated sessions,
   groups and assignments. If a move could disturb another assignment, hold
   it until the existing ownership and authorization are clear.
3. Read back the group ID and every expected member by session ID. Keep the
   verified group ID in the private roster. On a rerun, resolve that group
   and skip existing members. Clear pending changes only after authoritative
   readback confirms their effect or confirms that they had no effect. An
   empty listing after an ambiguous write still leaves the change pending.
   If identity, authorization, membership or prior effect stays
   unclear, report grouping as **unverified**. Do not create a second group
   or block independent authorized work.
4. If the harness has no native grouping capability, use the private roster
   and name sessions consistently, for example `Project · Role`. Report
   that grouping is unsupported. Use the same route checks and handoffs in
   either arrangement.

### Offline examples

- **Grouped:** A new mixed crew has lead L, engineer E and custom specialist
  C. The lead verifies there is no crew group, creates one within the grant,
  adds L, E and C, and confirms all three IDs. A neighboring session remains
  in its original assignment.
- **Rerun:** The same IDs are already present, so the lead makes zero group
  changes. If the previous create reportedly timed out and the group cannot
  be read back, the lead reports unverified grouping and makes no new create.
- **Unsupported:** The lead keeps the same three IDs and routes in the
  private roster and uses consistent titles. Handoffs proceed through
  approved routes.

## Inspect package inputs

Use Node.js 22 or later. The checker needs the path of the role directory
and one existing, approved shared skill directory. A solo bot with no shared
dependencies may point at a local empty directory. The package comes from
the directory that contains this reference. From the dotfiles root:

```sh
node skills/build-a-bot-squad/scripts/check.mjs \
  skills/build-a-bot-squad/assets/bots/lead skills project-blueprint
node skills/build-a-bot-squad/scripts/check.mjs bots/friday skills \
  build-a-bot-squad many-hands
node skills/build-a-bot-squad/scripts/check.mjs bots/glados skills
node skills/build-a-bot-squad/scripts/check.mjs bots/r2-d2 skills
```

The same command applies from any project with explicit paths to the checker,
role and shared skill directory. Each manifest has a `required` object and
can have an `onDemand` object. Use explicit local paths starting with `./`
or `../` as keys and unique lower-kebab skill names as values. Only the
approved shared directory and the bot's own `skills/` can supply packages.
The packaged templates resolve shared skills to the sibling catalog when
the whole skill lives in a reviewed skill directory. Move a template and
adjust its keys before use.

The checker reads role files and selected package trees. It prints the
required paths plus the on-demand names passed as arguments. It exits
nonzero without a ready list on a selected missing package, duplicate slug,
out-of-scope source or linked/nonregular selected resource. It makes no
writes and can be rerun on the same snapshot. Unselected on-demand files
can be checked later. Review package instructions, name, provenance and
revisions separately. Use operator-approved canonical roots and hold both
source trees stable through check and copy. The checker proves the local
file selection for that snapshot. It supplies no protection against later
changes to the listed paths.

## Rehearse a fresh copy

The following starts a standalone custom definition in a disposable directory.
Run from the reviewed dotfiles root with Node.js 22 or later.

```sh
squad_kit="$PWD/skills/build-a-bot-squad"
squad_demo=$(mktemp -d)
mkdir -p "$squad_demo/bots" "$squad_demo/skills"
cp -R "$squad_kit/assets/bots/custom" "$squad_demo/bots/evidence"
node "$squad_kit/scripts/check.mjs" \
  "$squad_demo/bots/evidence" "$squad_demo/skills"
```

The empty custom manifest prints `[]`. Fill its profile and session brief
before use. For a mixed crew, keep that role and add the lead and common
files as follows:

```sh
cp -R "$squad_kit/assets/bots/lead" "$squad_demo/bots/lead"
cp "$squad_kit/assets/MISSION.md" "$squad_kit/assets/HANDOFF.md" "$squad_demo/bots/"
cp -R skills/many-hands skills/work-follow-up "$squad_demo/skills/"
cat > "$squad_demo/bots/lead/required_skills.json" <<'JSON'
{
  "required": {
    "../../skills": ["many-hands", "work-follow-up"]
  },
  "onDemand": {
    "../../skills": ["project-blueprint", "once-bitten"]
  }
}
JSON
node "$squad_kit/scripts/check.mjs" \
  "$squad_demo/bots/lead" "$squad_demo/skills"
```

This checks only the required packages and prints `many-hands` and
`work-follow-up` under the disposable `skills/` root. To select an
on-demand package, first stage it from the approved source. Rerunning the
checker preserves the files and result.
Run the copy block in a fresh directory so it cannot overwrite a live
definition. The authoring tree now contains:

```text
<squad_demo>/
  bots/
    MISSION.md
    HANDOFF.md
    evidence/
      PROFILE.md
      AGENTS.md
      required_skills.json
    lead/
      PROFILE.md
      AGENTS.md
      required_skills.json
  skills/
    many-hands/
    work-follow-up/
```

Before launching a lead in a separate runtime workspace, provide the approved
`bots/MISSION.md` and `bots/HANDOFF.md` as readable files there or give
their verified paths in the assignment. Start the bot at its own runtime root.
The other role's instructions and private packages stay out of that scope.

## Verify discovery and authority

1. Use a clean disposable role-specific workspace. Copy the approved bot
   `AGENTS.md` once to the startup directory. Supply shared/project guidance
   and make its referenced role files available, such as Friday's examples.
   Give every bot the approved [handoff procedure](../assets/HANDOFF.md)
   as runtime context, including a standalone custom bot, Friday or GLaDOS.
   Verify it loaded alongside the role brief. For crew work also supply the
   approved mission as applicable. Supply [Group the crew](#group-the-crew)
   to the lead for authorized crew setup. Keep the package trees intact.
   In Codex, put the selected copies under that runtime's `.agents/skills/`
   and start it there. Use a native equivalent where supported. The role
   manifest and profile are authoring inputs. Native entry points may need
   explicit instructions and package staging.
2. In fresh bot, ordinary and peer sessions read back the working directory,
   effective instructions, catalog sources and selected package revisions.
   Watch for duplicates in parent, user or harness skill roots. An alternate
   Codex settings directory alone leaves user skill discovery to verify.
   Stop on ambiguous skill source. Select on-demand packages for the standing
   mission before launch. If a later event requires an absent package,
   preserve its key and grant. Verify a supported in-scope load or fresh
   start before resuming, or report the missing capability as a blocker.
   Check matching and near-miss prompts separately from explicit skill loading.
3. Before any live pilot, check runtime grants separately from discovery.
   Verify allowed reads, owned scratch writes and the exact return route.
   Probe denied reads or writes using harmless fixtures. Confirm that scoped
   sessions cannot reach unrelated credentials, connectors or triggers.
   A worktree isolates changes from other writers. Enforced filesystem and
   tool policy is what restricts access.
4. Rehearse the [handoff cases](../assets/HANDOFF.md#rehearse-with-a-synthetic-assignment)
   without native writes. With separate pilot authorization, test actual
   receipt, a later distinct event and a duplicate for the same key during
   active work. Compare an independent count of run starts with results.
   Use the native route or schedule only when the harness supports the
   scope and receipt. If it cannot demonstrate those, keep live behavior
   pending.

A copied role, successful offline checker run, or thread lookup alone
establishes neither runtime isolation nor native delivery.

The dotfiles `bots/friday`, `bots/glados` and `bots/r2-d2` definitions are
reusable role sources. Supply the approved, existing Session Nudge prompt
to R2-D2 as a reference. Apply the narrower role scope to its pass. The
existing Friday workspace and profile generator continue to
use their current source. Choose one session brief for a future authorized
activation and verify what it loads. Keep current sessions, schedules and
other integrations under their existing owners.
