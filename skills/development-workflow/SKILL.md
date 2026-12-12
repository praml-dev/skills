---
name: development-workflow
description: Coordinate adaptive research, design, planning, implementation and verification for software changes and resumed tasks. Select standalone workflow skills according to complexity, uncertainty, risk and explicit user requests.
---

# Development workflow orchestration

Read project instructions, [adaptive workflow](references/workflow.md) and [documentation rules](references/documentation.md). Inspect existing task evidence and decisions before selecting phases. Honor phase-only requests and stop at the requested boundary.

Load the current instructions of each selected skill through native skill discovery or its sibling SKILL.md:

- [research](../research/SKILL.md): establish current behavior and evidence.
- [design](../design/SKILL.md): resolve product or technical choices.
- [plan](../plan/SKILL.md): define implementation increments and checks.
- [implement](../implement/SKILL.md): execute authorized changes.
- [verify](../verify/SKILL.md): establish acceptance coverage and observed results.
- [code-review](../code-review/SKILL.md): independently review changes when required or useful.
- [handover](../handover/SKILL.md): preserve resumable state when transferring or pausing work.

Pass relevant requirements, decisions, source revisions and artifacts between phases. Reuse valid evidence rather than repeating completed work. If a required skill is unavailable, report the limitation and follow project instructions for that phase; do not pretend it was loaded. Separate sessions and delegation are optional.

Return to the appropriate earlier phase when new evidence invalidates assumptions. Obtain agreement on fundamental decisions before affected implementation. Use git-workflow for Git and hosted collaboration, and visual-pr for change descriptions when appropriate.

Optional role guidance for bounded delegation:
- [Locator](references/subagents/codebase-locator.md)
- [Analyzer](references/subagents/codebase-analyzer.md)
- [Pattern finder](references/subagents/codebase-pattern-finder.md)
- [External researcher](references/subagents/web-search-researcher.md)
- [Implementer](references/subagents/outline-implementer.md)

Report completed scope, verification evidence, unresolved decisions and next steps. Never claim a check passed without evidence.
