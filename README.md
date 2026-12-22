<p align="center">
  <img src="assets/logo.svg" alt="Praml Dev Skills" width="200">
</p>

# Praml Dev Skills

Portable [Agent Skills](https://agentskills.io/) for Pi, Codex CLI and Claude Code. Use lightweight workflows for simple tasks and explicit research, design, planning and verification for complex changes. Inspired by [HumanLayer skills](https://github.com/humanlayer/skills); see [the comparison](docs/humanlayer.md).

## Installation

Requires Bash and Git on Linux or macOS. Review [install.sh](install.sh) before running:

```bash
curl -fsSL https://raw.githubusercontent.com/praml-dev/skills/main/install.sh | bash
```

The installer detects agents on PATH. Select explicitly with `bash -s -- --pi`, `--codex`, `--claude` or `--all` after the pipe.

One checkout lives in `${XDG_DATA_HOME:-$HOME/.local/share}/praml-skills`. Individual skills are linked into:

| Agent | Skill directory |
| --- | --- |
| Pi and Codex CLI | `~/.agents/skills` |
| Claude Code | `~/.claude/skills` |

Pi and Codex share the same discovery directory; selecting either makes the skills available to both. Claude Code uses its own directory. Add `~/.local/bin` to PATH if needed.

```bash
praml-skills status
praml-skills update
praml-skills install --all
praml-skills uninstall
```

Updates require a clean checkout on main and fast-forward history. Existing managed installations are refreshed, including newly added skills; obsolete managed skill links are removed. Unrelated files and links are not overwritten. Uninstall removes managed links but retains the checkout. Restart agents after changes. In Baibysitter, provision a reviewed revision on the host and expose the skills read-only; do not update them from inside workers.

### Pi terminal titles

Pi installs also link the [task title extension](extensions/praml-task-title.ts) into `${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/extensions`. This applies to auto-detected Pi, `--pi`, and `--all`, not Codex-only or Claude-only installs. For an existing shared skills installation, run `praml-skills update` and then `praml-skills install --pi` once to add the extension.

In the Pi TUI, `/skill:code-review #123` shows `Code Review #123`, and `/skill:implement #123` shows `Impl: #123`. Short requests starting with a known action, like `Review #123` or `Implement #123`, work too. After the prompt finishes, the title is updated with a concise, model-generated summary of the task. This uses the currently selected model for an additional short request and sends it the submitted prompt; if the request fails, the initial inferred title remains. Titles are limited to 40 Unicode characters, stay when Pi stops working, including after cancellation, and are restored when you resume the session. Use `/task-title Impl: Login` to set a custom title. Automatic titles use the submitted prompt to generate a summary rather than relying only on the action and optional issue/PR reference.

## Usage

Ask for a task in natural language or explicitly select a skill. For example:

| Agent | Example |
| --- | --- |
| Pi | `/skill:develop Add pagination` |
| Codex CLI | `$develop Add pagination` |
| Claude Code | `/develop Add pagination` |

Use `develop` to plan and schedule end-to-end work, or use individual skills for particular phases. Development handoffs include the next implementation prompt and recommended model and thinking settings; the operator can schedule the worker or authorize the agent to launch it. No additional MCP server, subagent extension or hosting service is required for local workflows. If skill names collide, check which skill the agent actually discovers. See [Pi](https://pi.dev/docs/latest/skills), [Codex](https://developers.openai.com/codex/skills) and [Claude Code](https://code.claude.com/docs/en/skills) for discovery details.

### Skills

| Skill | Purpose |
| --- | --- |
| [at-a-glance](skills/at-a-glance/SKILL.md) | Refresh the registry task checklist with PR and live branch links, also from a registered source checkout |
| [develop](skills/develop/SKILL.md) | Adaptive workflow orchestration |
| [research](skills/research/SKILL.md) | Current behavior and source evidence |
| [design](skills/design/SKILL.md) | Requirements, alternatives and decisions |
| [plan](skills/plan/SKILL.md) | Verifiable implementation increments |
| [implement](skills/implement/SKILL.md) | Authorized implementation |
| [verify](skills/verify/SKILL.md) | Tests and verification evidence |
| [code-review](skills/code-review/SKILL.md) | Review findings and regressions |
| [handover](skills/handover/SKILL.md) | Resumable task context |
| [retro](skills/retro/SKILL.md) | Concrete, verifiable improvements after a task or session |
| [doctor](skills/doctor/SKILL.md) | Project diagnostics and authorized repairs |
| [project-gc](skills/project-gc/SKILL.md) | Remove redundant documentation and project artifacts |
| [code-gc](skills/code-gc/SKILL.md) | Remove obsolete implementations from past decisions |
| [git-workflow](skills/git-workflow/SKILL.md) | Local Git and collaboration routing |
| [git-for-github](skills/git-for-github/SKILL.md) | GitHub collaboration |
| [git-for-gitlab](skills/git-for-gitlab/SKILL.md) | GitLab collaboration |
| [git-for-codeberg](skills/git-for-codeberg/SKILL.md) | Codeberg and Forgejo collaboration |
| [show-me](skills/show-me/SKILL.md) | Focused visual explanations |
| [visual-pr](skills/visual-pr/SKILL.md) | Visual change request descriptions |
| [improve-agents-md](skills/improve-agents-md/SKILL.md) | Concise project instructions |

Cleanup is part of `develop`; request broader project-gc or code-gc when needed. Standalone diagnosis, retro and broader cleanup default to reporting unless changes are authorized.

### Project documentation

Use the [OKF 0.3 project profile](skills/develop/references/okf-project.md) for durable project and task records, either in a dedicated project repository or within a source repository. See the [example bundle](skills/develop/references/okf-example/index.md).

The project record and repository catalogue define discovery; each numbered task, e.g. `tasks/0042-debian-ubuntu-installer/task.md`, holds its own state and evidence. The first allocation in authoritative shared history keeps its ID; collisions take the next free number or a suffix. See [task numbering](skills/develop/references/task-numbering.md).

Use doctor to initialize or repair documentation, and the [documentation rules](skills/develop/references/documentation.md) for durable records and handover. Resolve issue trackers and CI independently of Git hosting; see [provider selection](skills/git-workflow/references/providers.md).

## License

Original content: [MIT](LICENSE). Adapted third-party content retains its copyright and license; see [third-party notices](THIRD_PARTY_NOTICES.md).
