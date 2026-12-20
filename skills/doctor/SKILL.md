---
name: doctor
description: Examine a project's structure, agent instructions, documentation, build and test setup, Git configuration and development readiness. Report evidence-based deficiencies, repair them when requested, or initialize authorized OKF project documentation.
---

# Project doctor

Identify the project root, requested scope and available repository state using git-workflow. Read applicable project instructions, including ancestor and nested instructions, and the project's documentation records. Distinguish local checkout state from remote-only inspection. For a multi-repository project, resolve the assigned repositories independently and examine additional repositories only within scope.

Inspect actual files, representative source, configuration and available checks. Use the [diagnostic checklist](references/checklist.md) proportionally to the project's size and purpose. Check the designated documentation root against the project profile and repository-specific conventions against reality; do not impose an unrelated source layout, stack, CI provider or optional tooling.

## Diagnose

Report concrete findings in priority order, with affected paths, evidence, impact and a proposed repair. Distinguish blockers that prevent intended work, evidenced defects and optional improvements; mark unverified checks explicitly. Identify whether the project is ready for development, ready with limitations, or blocked for the intended work, and qualify that assessment by scope.

## Repair or initialize when requested

Inspection and reporting are the default. If the user asks to fix findings, apply authorized, evidence-backed corrections within scope:

- Use improve-agents-md for missing or incorrect project instructions.
- Initialize or repair authorized project documentation using the [OKF project profile](../develop/references/okf-project.md), based on confirmed project identity, shared branch and repository roles. Report unknown facts rather than inventing records.
- Correct demonstrably stale paths, references, documented commands and project metadata. Use project-gc or code-gc for authorized removal of obsolete documentation or implementations respectively. Preserve unrelated work and deliberate conventions; do not invent facts or remove requirements to make the report look clean.
- Use develop for substantial implementation or restructuring; pass findings and do not restart diagnosis unless new evidence requires it. Ask before changing policy, resolving ambiguous requirements, adding infrastructure, modifying shared configuration or altering security and authorization boundaries.

Do not install dependencies, initialize Git, change remotes, create accounts or publish merely because diagnosis suggests it.

Recheck the affected findings after authorized repairs using verify where appropriate. Report resolved and outstanding findings, actual checks and checks not run. Follow the [documentation rules](../develop/references/documentation.md) for durable findings and git-workflow for authorized commits or publication.
