# Documentation

Resolve the authorized project documentation root from project instructions or coordinator context, independently of source repositories. Use the [OKF project profile](okf-project.md) for durable project and task records; project.md and repository records hold project metadata, while repository instructions govern local work. Resolve discrepancies against actual evidence before acting.

For an end-to-end development task, read the project and relevant repository records and allocate or resume its [numbered task directory](task-numbering.md). Keep the canonical task.md current at meaningful checkpoints and before handover. Record original intent, decisions, state, progress, blockers, next action, source revisions and verification evidence; link additional concepts only when useful. Link external issues and change requests rather than duplicating task records. Use [project-gc](../../project-gc/SKILL.md) to consolidate superseded material.

Individual skills follow the same rules when contributing to an existing task. A phase-only request, standalone inspection or review may return findings without creating a task or editing documentation. When a user has explicitly selected read-only work, do not edit even existing task records.

If the documentation root is missing or incomplete, use doctor when authorized; never invent a destination or treat an example bundle as a live project. Respect scope and sandbox permissions; commit coherent documentation updates via git-workflow when authorized. If writing or publication is unavailable, return the draft, intended destination if known, and actual evidence to the recipient or coordinator.
