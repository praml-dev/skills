<p align="center">
  <img src="assets/logo.svg" alt="Praml Dev Skills" width="200">
</p>

# Praml Dev Skills

A shared collection of reusable skills for AI coding agents. This repository aims to provide consistent, agent-independent workflows for researching, planning, implementing, reviewing and verifying software changes across projects.

Our approach is adaptive: lightweight for small changes, structured for complex tasks, and human-guided for fundamental decisions. Skills are intended to work both in regular development environments and inside isolated Baibysitter containers, with Pi as the first integration target.

The collection is under development. It will combine original skills with carefully reviewed and adapted upstream skills.

## Installation

On Linux or macOS with Bash and Git:

```bash
curl -fsSL https://raw.githubusercontent.com/praml-dev/skills/main/install.sh | bash
```

Inspect the script before executing it if desired. Installed agents are detected on PATH; select explicitly with `--pi`, `--codex`, `--claude` or `--all` after `bash -s --`. The installer uses a shared checkout under `${XDG_DATA_HOME:-$HOME/.local/share}/praml-skills` and individual skill symlinks. Existing unrelated skills are preserved. Run `praml-skills update` (or repeat the installer), `praml-skills status`, or `praml-skills uninstall` (retains checkout). Add `~/.local/bin` to PATH and restart agents after updates. Updates require a clean checkout and fast-forward history. In isolated environments install and update on the host.

## Usage

Make the required directories under `skills/` available to your coding agent using its native skill discovery mechanism. For Pi, configure the skill paths or install the collection through Pi's supported mechanisms. Keep shared skills separate from project-specific instructions.

### Project configuration

Declare project-specific workflow preferences in the project's `AGENTS.md`. A project may optionally designate a separate documentation repository for workflow documents and durable project knowledge.

Example:

```markdown
## Documentation
- Documentation repository: https://git.example.org/team/project-docs.git
- Local checkout: ../project-docs
- Task documents: tasks/
- Architecture decisions: architecture/decisions/
```

These are human-readable instructions, not a required machine-readable configuration schema. The local checkout and directory layout are examples; use the project's actual configuration.

When a documentation repository is configured, use it for the documentation assigned to it by the project, including research, plans, design decisions and handover documents as appropriate. Link related task documents from issues or change requests. Record relevant source repository revisions when useful. Follow the documentation repository's own instructions and authorized Git workflow; do not assume permission to clone, commit or push, or bypass sandbox restrictions.

Without a separate documentation repository, keep durable knowledge in the project repository and task-specific notes in the issue or change request when available. Temporary artifacts may use `.agents/artifacts/` or another project-approved location. If no persistent destination is accessible, return the documents to the user or coordinator for handoff.

### Git hosting configuration

Optionally declare the hosting provider, target remote, integration branch and publication rules in project instructions. Issue tracking and CI may use separate services. See [git-workflow](skills/git-workflow/SKILL.md) for provider selection and capability fallback.

### Workflow composition

Use `development-workflow` to select and coordinate phases, or invoke `research`, `design`, `plan`, `implement`, `verify`, `code-review` and `handover` independently. Make the phase skills available alongside `development-workflow`; it loads their instructions rather than duplicating them.

### Available skills

- [research](skills/research/SKILL.md): Investigate existing behavior and source evidence.
- [design](skills/design/SKILL.md): Compare alternatives and record decisions.
- [plan](skills/plan/SKILL.md): Define verifiable implementation increments.
- [implement](skills/implement/SKILL.md): Execute authorized changes incrementally.

- [handover](skills/handover/SKILL.md): Preserve resumable task context and transfer ownership.

- [verify](skills/verify/SKILL.md): Risk-based verification and reproducible evidence.

- [code-review](skills/code-review/SKILL.md): Evidence-based review of software changes.

- [git-for-codeberg](skills/git-for-codeberg/SKILL.md): Codeberg and Forgejo collaboration via authorized tools.

- [git-for-gitlab](skills/git-for-gitlab/SKILL.md): GitLab collaboration via authorized connectors or GitLab CLI.

- [git-for-github](skills/git-for-github/SKILL.md): GitHub collaboration via authorized connectors or GitHub CLI.

- [git-workflow](skills/git-workflow/SKILL.md): local Git operations and provider-neutral collaboration.

- [improve-agents-md](skills/improve-agents-md/SKILL.md): improve project instructions while preserving essential constraints.

- [development-workflow](skills/development-workflow/SKILL.md): adaptive orchestration of standalone workflow skills.
- [show-me](skills/show-me/SKILL.md): explain software with focused visual outlines.
- [visual-pr](skills/visual-pr/SKILL.md): prepare concise visual change descriptions for reviewers.

## License

Original content is licensed under the [MIT License](LICENSE). Third-party skills retain their applicable licenses and attribution; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
