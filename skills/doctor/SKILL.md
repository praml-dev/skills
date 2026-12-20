---
name: doctor
description: Examine a project's structure, agent instructions, documentation, build and test setup, Git configuration and development readiness. Report evidence-based deficiencies, repair them when requested, or initialize authorized OKF project documentation.
---

# Project doctor

Identify the project root, requested scope and available repository state using git-workflow. Read applicable project instructions, including ancestor and nested instructions, and the project's documentation records. Distinguish local checkout state from remote-only inspection. For a multi-repository project, resolve the assigned repositories independently and examine additional repositories only within scope.

Inspect actual files, representative source, configuration and available checks. Use the [diagnostic checklist](references/checklist.md) proportionally to the project's size and purpose. Check conformance to the project documentation profile and whether repository-specific conventions match reality; do not impose an unrelated source layout, stack, CI provider or agent-specific configuration. Missing optional features are not defects by themselves.

## Diagnose

Report concrete findings in priority order, with affected paths, evidence, impact and a proposed repair. Distinguish incorrect or missing configuration from improvement opportunities, and mark blocked or unverified checks explicitly. Identify whether the project is ready for development, ready with limitations, or blocked for the intended work, and qualify that assessment by scope.

## Initialize project documentation

When asked to initialize or repair project documentation, use the [OKF project profile](../develop/references/okf-project.md). Inspect the target root, resolve project identity, shared branch and repository roles, and create or correct the required records from confirmed information. Use improve-agents-md for missing or incorrect project instructions. Report unknown project facts and resolve conflicts before writing.

## Repair when requested

Inspection and reporting are the default. If the user asks to fix findings, apply authorized, evidence-backed corrections within scope:

- Use improve-agents-md to create missing project instructions or correct existing ones. Respect the project's chosen instruction file and scoped rules; do not create duplicate instructions merely to support another agent.
- Correct demonstrably stale paths, references, documented commands and project metadata. Use project-gc or code-gc for authorized removal of obsolete documentation or implementations respectively. Preserve unrelated work and deliberate conventions; do not invent facts or remove requirements to make the report look clean.
- Use develop for changes requiring implementation, tests or substantial restructuring. Ask before changing policy, resolving ambiguous requirements, adding infrastructure, modifying shared configuration or altering security and authorization boundaries.

Do not install dependencies, initialize repositories, change Git remotes, create accounts or publish changes just because a diagnostic suggests doing so. Respect project and sandbox permissions; hand off blocked work to the coordinator.

Recheck the affected findings after authorized repairs using verify where appropriate. Report resolved and outstanding findings, actual checks and checks not run. Follow the [documentation rules](../develop/references/documentation.md) for durable findings and git-workflow for authorized commits or publication.
