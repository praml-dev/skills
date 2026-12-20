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

Updates require a clean checkout on main and fast-forward history. Existing managed installations are refreshed, including newly added skills; obsolete managed links are removed. Unrelated skills are not overwritten. Uninstall removes managed links but retains the checkout. Restart agents after changes. In Baibysitter, provision a reviewed revision on the host and expose the skills read-only; do not update them from inside workers.

## Usage

Ask for a task in natural language or explicitly select a skill. For example:

| Agent | Example |
| --- | --- |
| Pi | `/skill:develop Add pagination` |
| Codex CLI | `$develop Add pagination` |
| Claude Code | `/develop Add pagination` |

Use the orchestrator for end-to-end work or individual skills for particular phases. No additional MCP server, subagent extension or hosting service is required for local workflows. Claude Code may already provide a bundled code-review skill; the personal skill takes precedence in supported versions. Check the agent's skill list if names collide. See [Pi](https://pi.dev/docs/latest/skills), [Codex](https://developers.openai.com/codex/skills) and [Claude Code](https://code.claude.com/docs/en/skills) for discovery details.

### Skills

| Skill | Purpose |
| --- | --- |
| [develop](skills/develop/SKILL.md) | Adaptive workflow orchestration |
| [research](skills/research/SKILL.md) | Current behavior and source evidence |
| [design](skills/design/SKILL.md) | Requirements, alternatives and decisions |
| [plan](skills/plan/SKILL.md) | Verifiable implementation increments |
| [implement](skills/implement/SKILL.md) | Authorized implementation |
| [verify](skills/verify/SKILL.md) | Tests and verification evidence |
| [code-review](skills/code-review/SKILL.md) | Review findings and regressions |
| [handover](skills/handover/SKILL.md) | Resumable task context |
| [retro](skills/retro/SKILL.md) | Evidence-based improvement after a task or session |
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

Use `doctor` to inspect readiness and diagnose deficiencies, `retro` to learn from actual outcomes, `project-gc` to eliminate redundant documentation and project artifacts, and `code-gc` to remove implementations superseded by earlier tasks and decisions. Cleanup within the task's scope is part of `develop`; request broader GC when needed. Standalone diagnostics, retrospectives and broader cleanup default to reporting unless changes are authorized.

### Project documentation

Use the [OKF 0.3 project profile](skills/develop/references/okf-project.md) for durable project and task records, either in a dedicated project repository or within a source repository. See the [example bundle](skills/develop/references/okf-example/index.md).

```text
project/
├── index.md
├── AGENTS.md
├── project.md
├── repositories/
│   └── application.md
└── tasks/
    └── 0042-debian-ubuntu-installer/
        └── task.md
```

- **AGENTS.md:** project-specific instructions and repository access/publication rules; source repositories may point to the project documentation root.
- **project.md and repositories/:** project identity, repository discovery, roles and shared branches.
- **tasks/:** numbered task directories, each with a canonical task.md. Short OKF extension fields such as `x-taskid` and `x-taskstate` identify the task and its workflow state. Additional documents are optional.

Concurrent allocations are reconciled without overwriting existing tasks: the first allocation in shared history keeps its ID; the other task takes the next free number or a suffix such as `0042b`. See [task numbering](skills/develop/references/task-numbering.md).

Use doctor to initialize, inspect or repair project documentation. Keep external issues and change requests linked to task records rather than duplicating them. Resolve issue trackers and CI independently of Git hosting. See [documentation rules](skills/develop/references/documentation.md) and [provider selection](skills/git-workflow/references/providers.md).

## License

Original content: [MIT](LICENSE). Adapted third-party content retains its copyright and license; see [third-party notices](THIRD_PARTY_NOTICES.md).
