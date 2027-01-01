# Copy, check and stage a bot

- [Choose the smallest setup](#choose-the-smallest-setup)
- [One chief with temporary specialists](#one-chief-with-temporary-specialists)
- [Group the crew](#group-the-crew)
- [Inspect package inputs](#inspect-package-inputs)
- [Maintain active input evidence](#maintain-active-input-evidence)
- [Rehearse a fresh copy](#rehearse-a-fresh-copy)
- [Provision before launch](#provision-before-launch)
- [Verify discovery and authority](#verify-discovery-and-authority)
- [Verify messaging](messaging.md)
- [Verify repeated delivery](#verify-repeated-delivery)

## Choose the smallest setup

Set project priority with the operator during assembly, even for a
standalone role. Record the class in the mission or standalone profile.
Keep reserve thresholds, usage sources and overrides in approved
machine-local policy. Apply the [work eligibility rules](operations.md)
before dispatch or resume. Priority grants no authority.

Open `PROFILE.md` with the outcome and who owns it. Use **When to act**
for triggers and limits, **How to decide** for preferences and guarantees,
and **What to return** for evidence, recipients and stopping conditions.
Give one example where new evidence changes the decision. For instance,
a passing retry can clear a failed check while its cause remains unknown.

Use `AGENTS.md` for execution steps, failure handling and skill
routing. Keep examples.md optional for worked cases that would distract
from the procedure. Link it from the brief. Use the
[custom profile](../assets/bots/custom/PROFILE.md) to fill gaps in a preset.

Keep private crews under an ignored `.local/bots/` after checking that Git
ignores the paths. Shared templates use role names and synthetic examples.
Check the staged diff for names, local paths, real session IDs, secrets and
private links before publishing it.

- **One ordinary assignment:** use its [handoff](../assets/HANDOFF.md). A one-off
  session needs no standing role, trigger or roster.
- **One bespoke bot:** copy `assets/bots/custom` from this skill to
  `bots/<role-id>` in an approved authoring workspace. Fill its role card and
  session brief. The empty required group works with the selected tools
  it already has. Give the bot an event source it owns and a private
  route to its human. A crew mission is optional.
- **One chief with temporary specialists:** choose this when a project needs
  continuity but specialist work ends with each assignment. Follow the
  [chief-only setup](#one-chief-with-temporary-specialists).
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

## One chief with temporary specialists

Copy the full `assets/bots/lead` directory, the
[mission](../assets/MISSION.md) and the [handoff](../assets/HANDOFF.md).
Name the chief as the sole standing owner. Record which events reach the
chief, which work can be delegated and how results return. Provision and
verify the chief before launch. Direct requests can be the only trigger.
In that case, name the authorized requesters in the chief’s `PROFILE.md`
and update the return route to match.

For each bounded assignment, follow the
[temporary specialist procedure](../assets/bots/lead/AGENTS.md#temporary-specialists).
Keep the chief in the project group. Temporary workers need no standing
roster entry, role directory, separate sidebar chat or schedule.

For example, a release owner can ask a reviewer to inspect a single
candidate. The reviewer finishes after returning evidence. If the build
changes, the chief owns the new review request. If someone must handle
future release events independently, seek authorization to provision
that role through the standing crew procedure.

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
node skills/assemble-a-bot-crew/scripts/check.mjs \
  skills/assemble-a-bot-crew/assets/bots/lead skills project-blueprint
node skills/assemble-a-bot-crew/scripts/check.mjs bots/friday skills \
  assemble-a-bot-crew many-hands
node skills/assemble-a-bot-crew/scripts/check.mjs bots/glados skills
node skills/assemble-a-bot-crew/scripts/check.mjs bots/r2-d2 skills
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

## Maintain active input evidence

At launch, retain the checked source revision, exact selected paths and
verified fingerprints as startup evidence. Keep current verification
separate. In the private roster or existing input manifests, identify
which roles depend on each shared input and which revisions or digests
were last verified for active use.

At resume, compare current inputs to that active record. For example,
from the approved input root run `shasum -a 256 -c <role>/inputs.sha256`
where that file is the existing active manifest. A successful structural
check does not establish a digest match. If one shared handoff changes,
mark it stale for every role that consumes it. Hold work that depends on
it. Continue unaffected work within its grant.

After an authorized edit, compare the changed input to the approved
source or reviewed diff, check its effect on each consuming role, and
reverify those inputs. Update active evidence only after verification.
Preserve startup pins and prior receipts. An unexplained mismatch stays
unverified. Hashing today's bytes supplies no approval or provenance.

## Rehearse a fresh copy

The following starts a standalone custom definition in a disposable directory.
Run from the reviewed dotfiles root with Node.js 22 or later.

```sh
crew_kit="$PWD/skills/assemble-a-bot-crew"
crew_demo=$(mktemp -d)
mkdir -p "$crew_demo/bots" "$crew_demo/skills"
cp -R "$crew_kit/assets/bots/custom" "$crew_demo/bots/evidence"
node "$crew_kit/scripts/check.mjs" \
  "$crew_demo/bots/evidence" "$crew_demo/skills"
```

The empty custom manifest prints `[]`. Fill its profile and session brief
before use. For a mixed crew, keep that role and add the lead and common
files as follows:

```sh
cp -R "$crew_kit/assets/bots/lead" "$crew_demo/bots/lead"
cp "$crew_kit/assets/MISSION.md" "$crew_kit/assets/HANDOFF.md" "$crew_demo/bots/"
cp -R skills/many-hands skills/work-follow-up "$crew_demo/skills/"
cat > "$crew_demo/bots/lead/required_skills.json" <<'JSON'
{
  "required": {
    "../../skills": ["many-hands", "work-follow-up"]
  },
  "onDemand": {
    "../../skills": ["project-blueprint", "once-bitten"]
  }
}
JSON
node "$crew_kit/scripts/check.mjs" \
  "$crew_demo/bots/lead" "$crew_demo/skills"
```

This checks only the required packages and prints `many-hands` and
`work-follow-up` under the disposable `skills/` root. To select an
on-demand package, first stage it from the approved source. Rerunning the
checker preserves the files and result.
Run the copy block in a fresh directory so it cannot overwrite a live
definition. The authoring tree now contains:

```text
<crew_demo>/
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

## Provision before launch

Finish provisioning every standing role before creating its session. Friday
checks the lead's provision. The lead checks each specialist's provision.
Hold creation of placeholder sessions until these checks are complete.

- Fill and review the role's `PROFILE.md` and `AGENTS.md`. Finish and
  approve the crew mission, the handoff procedure and referenced guidance.
  Hold launch if the mission or any required input is missing or unfinished.
  Pin the sources, role files and selected skill packages.
- Run the read-only readiness check below. It resolves the required and named
  on-demand packages and rejects missing files, empty role or handoff
  files, blank entry points of selected skills and recognizable starter
  fields. It prints paths and a `role-files-ready` status. Review the
  actual scope and grants separately.
  The positional checker above remains suitable for unfilled packages.
- Prepare the startup workspace or explicitly loaded inputs before launch.
  Verify the locations of the role brief, shared and target instructions,
  handoff, and selected whole package trees. Make reference paths available.
  Record the planned loading method and intended tool grants in the
  existing private roster or handoff. For every standing role, record the
  approved path or exact supplied copy of the [operating guide](operations.md)
  and make it readable at launch and resume, including from scheduled
  prompts. Verify this after moving the handoff out of the kit. Hold
  eligibility-dependent work while its guide is unavailable. Supply the
  [grouping procedure](#group-the-crew) and [messaging guide](messaging.md)
  to the lead where applicable. Include the [cadence guide](cadence.md)
  for owners of adaptive watches.

From the dotfiles root with the fresh disposable crew example, fill the
copied mission before checking the lead. This synthetic mission is for the
file rehearsal only.

```sh
cat > "$crew_demo/bots/MISSION.md" <<'MISSION'
# Fixture evidence crew

- Outcome and proof: compare two synthetic reports and retain a result.
- Decision owner: fixture operator.
- Project priority: essential.
- Project lead: lead.
- Workstreams: evidence owns the read-only comparison.
- Next checkpoint: the operator reviews the local comparison after the run.
- Scope: synthetic inputs and the disposable evidence directory.
- Holds: native dispatch, live writes and publication.
- Private records: fixture roster and keyed receipts.
MISSION
node skills/assemble-a-bot-crew/scripts/check.mjs --ready \
  "$crew_demo/bots/lead" "$crew_demo/skills" "$crew_demo/bots/HANDOFF.md"
```

Expect `role-files-ready` and the two required skill paths. Give the
lead's first turn the pinned setup and operating guides and the filled
mission and handoff. For this example record and verify the guide paths
under `"$crew_kit/references/"` and mission and handoff paths under
`"$crew_demo/bots/"`. Supply verified copies when the harness cannot
expose those paths. The readiness checker does not verify this handoff.

For a standalone bot, pass its own prepared directory and approved handoff.
Put any selected on-demand skill names after the handoff path. Exit zero
covers local files in the pinned snapshot. It does not establish effective
context, working directory, isolation, or messaging access.

## Verify discovery and authority

Use the first authorized turn for provisioning and verification. Hold task
execution until the lead or pilot operator verifies the observed setup.

1. **Native discovery.** Start at the prepared role workspace when the
   harness supports it. For Codex, stage the selected copies under that
   runtime's `.agents/skills/` and the approved brief as `AGENTS.md`.
   Read back the actual working directory, effective instruction sources,
   skill sources and package revisions. Exercise a harmless role-specific
   instruction that is absent from the startup prompt and a matching
   behavior for each selected skill. Use an ordinary or peer session as a
   negative control for role-private behavior and skills. Report native
   discovery as observed only for what the readback and probe verify.
2. **Explicit load.** If the harness uses a shared startup directory or
   cannot verify native discovery, supply the pinned file paths or reviewed
   contents in the first turn. Load the approved role brief, handoff,
   other required guidance and selected skills explicitly. Verify the
   pinned paths actually read or compare the supplied copies against the
   reviewed inputs. With a contents-only startup, use a separate authorized
   probe turn. For a path-based load, probe after the read. In either case,
   exercise the role-specific behavior and each selected skill without
   restating the expected behavior. Record explicit loading separately
   and leave native discovery
   unverified. Hold affected work if sources, required capabilities or
   behavior cannot be verified. If a later event needs an unstaged skill,
   retain its key and grant. Verify a supported in-scope load or fresh start
   before resuming, or report the missing capability as a blocker. A fresh
   start does not prove repeated delivery to the original session. An
   alternate settings directory alone leaves user skill discovery to verify.
   Account for collisions in parent, user and harness skill roots.
3. **Enforced grants.** Probe approved reads, owned scratch writes, the
   exact return route and denied access using harmless inputs. Record
   enforceable controls and unexplained differences separately from
   discovery. A shared workspace or explicitly loaded brief can establish
   instructions. A worktree can keep edits apart. Access boundaries depend
   on verified filesystem and tool enforcement. Block work that requires
   an isolation boundary the harness cannot demonstrate.

## Verify repeated delivery

Use the [handoff cases](../assets/HANDOFF.md#rehearse-with-a-synthetic-assignment)
offline before the pilot. Friday owns fresh-session pilots. Under separate
authorization for the exact actions and route, verify the following:

1. Send a small first assignment by the approved route and read back keyed
   acceptance. Hold its completion at a controlled fixture checkpoint.
   Deliver the same key and pins while the first run is active. Confirm
   that the duplicate arrived before terminal result and that only one
   execution started. If the harness only queues it until later, record
   the observed serialization and leave active duplicate handling unverified.
2. Finish the first assignment and verify its durable result. Replay that
   key and pins after completion, with the coordinator receipt still
   unconfirmed in the fixture. Check that replay reconciles the existing
   result without repeating an execution or side effect. Verify and record
   the receipt through the approved route. An ambiguous write or send
   remains pending until authoritative readback supports recovery.
3. Deliver a distinct second assignment to the same verified current role
   session. Use a new key and verify its separate acceptance, result and
   receipt. Compare independent counts of execution starts and effects
   with the durable results. Keep the first result and mark repeated
   delivery pending if the harness lacks a verified return or follow-up
   send grant. Readback alone cannot prove a second message could be sent.
4. Check that a stale route cannot dispatch or start work. Use the approved
   roster and current harness evidence to reconcile ownership and route.
   Report unsupported or unverified cases separately.

The dotfiles `bots/friday`, `bots/glados` and `bots/r2-d2` definitions are
reusable role sources. Supply the approved, existing Session Nudge prompt
to R2-D2 as a reference. Apply the narrower role scope to its pass. The
existing Friday workspace and profile generator continue to
use their current source. Choose one session brief for a future authorized
activation and verify what it loads. Keep current sessions, schedules and
other integrations under their existing owners.
