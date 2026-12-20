---
name: verify
description: Verify software changes against requirements using relevant builds, tests, static checks, manual acceptance checks and CI evidence. Use after implementation, before handover, or when asked to validate a change independently.
---

# Verify software changes

Read project instructions, acceptance criteria, agreed scope and the current diff. Identify the exact revision or dirty working tree being verified. Select checks proportional to the change and its risk; consult [verification evidence](references/evidence.md). Reuse observed evidence only when its revision, affected behavior, environment and required checks remain applicable; otherwise rerun.

1. Discover project-supported commands from instructions, build configuration and CI definitions. Prefer existing checks over invented substitutes.
2. Map changed behavior and acceptance criteria to checks. Include regression and failure paths where relevant. Use code-review for independent review when appropriate.
3. Run authorized checks in a suitable isolated environment. Do not modify production systems, weaken assertions, disable safeguards or install dependencies without applicable authorization.
4. Inspect actual exit status, output and test results. Distinguish failures caused by the change from established baseline failures only when supported by evidence. Do not hide flaky results behind successful retries.
5. If fixes are authorized, correct defects and rerun affected checks. Otherwise report findings and blockers without modifying code.
6. Resolve remote checks through git-workflow and the appropriate provider or independent CI capability. Match results to the intended revision and integration context. Never substitute remote status for unperformed local checks.
7. Report acceptance coverage and observed results using the evidence rules. Record durable evidence and task progress under the [documentation rules](../develop/references/documentation.md).

Never claim successful verification from inspection alone. A passing build is not proof that all acceptance criteria are met.
