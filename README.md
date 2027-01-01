# dotfiles 🧰

This is a working configuration repository for terminal tools, editors, and
coding agents. The skills and instructions evolve as experiments become useful
or get retired. Use a reviewed commit for repeatable installs and refresh when
you want the changes from a newer revision.

[![License](https://img.shields.io/github/license/madflojo/dotfiles)](LICENSE)

## Set up a new machine

- **Basic setup.** Install Git and your coding agent. The selective install
  examples use GitHub CLI with `gh skill install` support. The optional
  Skills CLI path uses Node.js 22.20+ with npm.
- **Full profile setup.** Also install Node.js 22+ to read the catalog.
- **Use bundled helpers.** Install Go 1.26+. Workspace setup also uses Git
  on macOS or Linux.
- **Develop and validate.** Install Go 1.26+, Git, GitHub CLI with skill support,
  Node.js 22.20+ with npm, Make, and Lychee 0.24.2. Use Node.js 26.15.1+ in the
  26.x series for the optional Blueprint handbook.

The repository also contains Vim, tmux and Carbon settings. Inspect each file
before copying it over an existing configuration.

```sh
git clone https://github.com/madflojo/dotfiles.git
cd dotfiles
git checkout --detach REVIEWED_DOTFILES_SHA
```

Replace `REVIEWED_DOTFILES_SHA` with the commit you inspected.

Choose how much to install.

| Setup | What to install | Start here |
| --- | --- | --- |
| Minimal | One skill for a current task, or just the editor and terminal settings | [Install one skill](docs/skills.md#install-one-skill) |
| Full engineering profile | Shared agent guidance and all skills listed under `required`. Add optional tools for the work you do. | [Agent guidance](#agent-guidance-installation) and [stage the full profile](docs/suite.md#set-up-or-refresh) |

On a machine with existing customizations, back up the destinations first.
After installation, start a fresh session and confirm it can find the
guidance and selected skills. The checkout does not install anything by itself.

## Bundled agent skills

See the [suite guide](docs/suite.md) for the default setup, optional
skills and how to refresh a local installation.

Interactive workflows cover setup, exploration, delegation and recovery
with `repo-baseline-setup`, `kick-it-around`, `many-hands` and `once-bitten`.
Engineering knowledge answers specific technical questions. Tribunal
personas define what reviewers value. Use the optional
[comparison guide](skills/once-bitten/references/dual-use.md) to evaluate
a replacement alongside an installed skill.

| Skill | What it does |
| --- | --- |
| [fun-commit-msg](skills/fun-commit-msg/SKILL.md) | Write Conventional Commits and commit reviewed changes, with a little personality |
| [fun-pull-requests](skills/fun-pull-requests/SKILL.md) | Prepare and open pull requests with clear descriptions and verified results |
| [session-analyzer](skills/session-analyzer/SKILL.md) | Analyze sessions for evidence-backed skill and agent-guidance improvements |
| [work-follow-up](skills/work-follow-up/SKILL.md) | Keep assigned PRs and linked stories owned through feedback, validation, and completion |
| [learn-this-project](skills/learn-this-project/SKILL.md) | Explore a repository and explain how it works, with evidence |
| [review-this](skills/review-this/SKILL.md) | Review code and documentation for concrete issues |
| [dont-overcomplicate-things](skills/dont-overcomplicate-things/SKILL.md) | Choose the simplest design that meets the consumer’s needs and explain when extra complexity is worthwhile |
| [repo-baseline-setup](skills/repo-baseline-setup/SKILL.md) | Bootstrap a repo and ignored local workspace |
| [kick-it-around](skills/kick-it-around/SKILL.md) | Explore unresolved product choices |
| [many-hands](skills/many-hands/SKILL.md) | Coordinate independent assignments |
| [assemble-a-bot-crew](skills/assemble-a-bot-crew/SKILL.md) | Define one custom bot or adapt engineering crew templates |
| [bug-detective](skills/bug-detective/SKILL.md) | Isolate the first wrong result |
| [bye-bye-legacy](skills/bye-bye-legacy/SKILL.md) | Migrate callers and verify safe removal |
| [should-i-script-it](skills/should-i-script-it/SKILL.md) | Decide which repeated checks to automate |
| [once-bitten](skills/once-bitten/SKILL.md) | Recover safely and turn corrections into tests |
| [validate-with-code](skills/validate-with-code/SKILL.md) | Test a disputed assumption before choosing a design |
| [engineering-decision](skills/engineering-decision/SKILL.md) | Compare alternatives and preserve decision evidence |
| [behavioral-testing](skills/behavioral-testing/SKILL.md) | Challenge weak tests at the public interface |
| [concurrency-review](skills/concurrency-review/SKILL.md) | Trace competing owners, cancellation and cleanup |
| [non-functional-requirements](skills/non-functional-requirements/SKILL.md) | Identify measurable operating requirements and evidence gaps |
| [engineering-tribunal](skills/engineering-tribunal/SKILL.md) | Bring independent reviewers to consequential engineering decisions |
| [diagram-quality](skills/diagram-quality/SKILL.md) | Make diagrams easier to follow while keeping them technically accurate |
| [say-it-plainly](skills/say-it-plainly/SKILL.md) | Trial for clear updates, briefs, proposals, slide copy, and other general prose |
| [technical-writing](skills/technical-writing/SKILL.md) | Draft, edit, and review technical documentation, including ADRs, RFDs, PRDs, and architecture blueprints |
| [project-blueprint](skills/project-blueprint/SKILL.md) | Connect requirements, architecture decisions and implementation specs to CALM models and a local HTML handbook |
| [material-design-m3](skills/material-design-m3/SKILL.md) | Build and review web interfaces using Material 3 |

Install `diagram-quality` for your user account with Skills CLI:

```sh
npx skills@1.9.0 install https://github.com/madflojo/dotfiles \
  --skill diagram-quality --global
```

Replace `diagram-quality` with any skill in the table, or omit the
`--skill diagram-quality` option to browse the available skills.
Leave off `--global` to install in the current project instead.

See [skill installation and releases](docs/skills.md) for local installs,
version pinning, and release details.
[Go style](https://github.com/madflojo/go-style-agent-skill) lives in its own
repository.

## Agent guidance installation

The shared guidance covers context loading, planning, validation, and review.
Install it separately from the skills.

1. Inspect and back up existing destination files. If a destination is a
   symlink, remove only the link before copying; `cp` follows destination
   symlinks and would overwrite the linked file. Apply this precaution to any
   separate agent entrypoint too. Preserve your existing `AGENTS-local.md`.
2. From this repository, copy the complete shared set into your home directory:

   ```sh
   cp AGENTS.md AGENTS-working-style.md AGENTS-workflow.md \
     AGENTS-validation.md AGENTS-review.md AGENTS-architecture.md "$HOME/"
   ```

   This replaces files with matching names. Repeat the complete copy when
   updating shared guidance so the entrypoint and companion files stay in sync.
3. Configure your agent to load `$HOME/AGENTS.md`. If it requires an entrypoint
   in another location, copy `AGENTS.md` there too. Companion files still load
   from `$HOME`, regardless of where the entrypoint lives.
4. Use `$HOME/AGENTS-local.md` for machine-specific additions. Keep it separate
   from shared updates. If you keep a local copy in this repository, leave it
   untracked and locally ignored.

## Start a Friday session

Friday coordinates sessions and verifies results. Project sessions handle
research, implementation and project changes. Status checks are read-only.
Creating, resuming, messaging or archiving sessions requires authorization
and tools that support the action.

After setting up the shared guidance above, start a primary session from
the checkout root using either command.
For Codex desktop, open the `friday` folder and start a new chat.

```sh
codex -C friday
(cd friday && copilot)
```

For an existing chat, replace the path in this request with the file’s
absolute path on that machine.

> Read /path/to/dotfiles/friday/AGENTS.md and use Friday mode in this chat.
> Keep my personal and project instructions in effect.

Leave [Friday’s instructions](friday/AGENTS.md) in this folder. Copying them
to your global instructions would affect ordinary chats. To leave Friday,
start a fresh session outside the folder without requesting the mode.

Update each checkout to the same reviewed revision. From each repository
root, compare the output of `git hash-object friday/AGENTS.md` across machines.
Start a fresh Friday session or explicitly request a reread after updates.
Ask which instructions loaded. If Friday is missing, check the starting
folder and any `AGENTS.override.md` there. See [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md).

Syncing this file does not copy credentials, permissions, transcripts,
schedules or live state. Available tools and visible sessions can differ
by machine.

### Optional named agents

[Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents?surface=app)
and [Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference)
use different profile formats. Check for existing agents named `friday`
before enabling a personal profile. Run one generator at a time and avoid
editing the destination during refresh. From the dotfiles root, use Node.js
22 or later to generate either profile. No npm install is needed. The
destination filesystem must support hard links for first-time setup.

- **Codex** — Run `node scripts/friday.mjs codex` to write
  `~/.codex/agents/friday.toml`. In a fresh session, ask Codex to delegate
  a status check to the `friday` subagent.
- **Copilot CLI** — Run `node scripts/friday.mjs copilot` to write
  `~/.copilot/agents/friday.agent.md`. Start with `copilot --agent friday`.

The generator honors `CODEX_HOME` and `COPILOT_HOME`. Each profile embeds
the full [shared instructions](friday/AGENTS.md). Edit that file, sync the
checkout and rerun the same commands on each machine. A second run reports
`Unchanged` when the profile matches. If a local edit, unrelated file or
symlink blocks refresh, inspect and back it up before moving it aside.

The Codex subagent reports back to its parent and inherits its permissions.
Neither profile grants access to sessions, schedules or other tools.
If the host lacks a tool, Friday must report the gap. Copilot CLI supports
[workspace instructions](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions)
and limits [agent prompts](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
to 30,000 characters. Other Copilot surfaces may use different discovery rules.

## Bot roles and events

[Assemble a Bot Crew](skills/assemble-a-bot-crew/SKILL.md) includes a
[role template](skills/assemble-a-bot-crew/assets/bots/custom/PROFILE.md),
[schedule template](skills/assemble-a-bot-crew/assets/recurring/schedules.template.json)
and [messaging setup](skills/assemble-a-bot-crew/references/messaging.md).

[Friday](bots/friday/PROFILE.md) handles [lead returns](bots/friday/schedules.json)
on events. [GLaDOS](bots/glados/PROFILE.md) has a proposed
[weekly learning review](bots/glados/schedules.json). Both plans are
inactive. Installing a skill does not schedule a job.

## What's here

| File or directory | Purpose |
| --- | --- |
| [.vimrc](.vimrc) | Vim settings, plugins, and editor preferences |
| [.tmux.conf](.tmux.conf) | tmux status line and key bindings |
| [.carbon-now.json](.carbon-now.json) | Preset for carbon.now.sh exports |
| [AGENTS.md](AGENTS.md) | Agent instruction entrypoint and loading rules |
| `AGENTS-*.md` | Working style, delivery, checks, reviews, and architecture |
| [scheduled-prompts/](scheduled-prompts/session-nudge.md) | Saved prompts for scheduled agent work |
| [skills/](#bundled-agent-skills) | Independently installable agent skills |

## Contributing

Use a short-lived branch and keep each pull request focused. See
[CONTRIBUTING.md](CONTRIBUTING.md) for checks, squash titles, dependency
updates,
and the release process.

## License

Apache-2.0. See [LICENSE](LICENSE). Deck It Out retains its upstream
[MIT license](skills/deck-it-out/LICENSE).
