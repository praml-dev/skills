# Relationship to HumanLayer skills

Upstream: [humanlayer/skills](https://github.com/humanlayer/skills), reviewed commit `4d69d20f6e9b57b4fcf0d501ccfb1be961f0f329`. This is an adapted collection, not a drop-in replacement or a fork that tracks upstream automatically.

| HumanLayer skill | Praml Dev counterpart | Difference |
| --- | --- | --- |
| rpi | develop, research, design, plan, implement | Adaptive orchestration; independent phases, optional sessions/delegation, numbered OKF task records instead of prescribed local artifacts and phase templates |
| show-me | show-me | Visual explanations retained; portable rendering and headless HTML |
| visual-pr | visual-pr | Visual reviewer descriptions retained; hosting-neutral, authorized publication |
| improve-claude-md | improve-agents-md | Portable Markdown conditions, preserved mandatory constraints, project instruction scope |
| narrow-react-prop-types | Not included | React-specific rather than a general workflow |
| build-iterated-agentic-loop | Not included | Scheduled CI agent orchestration is outside the current collection |
| design-control-loop | Not included | Recurring measurement-driven agent automation is outside the current collection |

## Added independently

- verify, code-review and handover: explicit evidence, independent review and resumable transfer.
- git-workflow and provider skills for GitHub, GitLab and Codeberg/Forgejo: local Git separated from hosted collaboration, with coordinator handoff and independent issue tracker/CI resolution.
- retro, doctor, project-gc and code-gc: task-based learning, project diagnostics and regular cleanup of obsolete documentation and implementations.
- OKF project and repository records, numbered tasks with collision reconciliation, a central Bash installer and user-controlled updates for Pi, Codex CLI and Claude Code.

The upstream research questions, research, design discussion, product requirements, technical design, implementation outline and implementation phases are represented as flexible instructions, not separate mandatory create/iterate commands. Optional specialist roles and delegation are incorporated into research and implement. Upstream's fixed per-phase numbered files and metadata schema, fresh-session defaults, host-specific XML tags, Claude plugin manifests, duplicated templates, upstream automation scripts and executable CI templates are not carried over.

See [third-party notices](../THIRD_PARTY_NOTICES.md) and each adapted skill's UPSTREAM.md for provenance and license details.
