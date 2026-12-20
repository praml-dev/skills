---
name: retro
description: Reflect on a completed or interrupted development task or agent session, identify what worked and what caused friction or failures, and propose or apply authorized improvements for future work.
---

# Retrospective

Identify the task or session to review; default to the current one. Read its requirements, decisions, handover, actual changes, verification results and available session evidence. Use git-workflow for repository and collaboration context. State what evidence is missing; do not reconstruct imaginary events or expose secrets from session logs.

## Learn from the work

- Identify what went well and should be retained, including effective decisions, checks and handoffs.
- Identify concrete misunderstandings, unnecessary iterations, avoidable context consumption, wasted tool calls, defects, blockers and failed or missing feedback loops.
- Trace each significant problem to its likely cause. Distinguish observed facts from hypotheses, one-off mistakes from recurring risks, and project-specific issues from reusable lessons.
- Prefer a change that prevents recurrence over a reminder to be more careful. Consider better project navigation or terminology, clearer requirements, smaller tasks, improved tooling, deterministic checks, stronger tests, and more focused agent instructions. Do not prescribe a new rule or tool without evidence of its benefit.

## Recommend and improve

Prioritize a small set of improvements by expected impact and effort. For each, report the observed problem, cause or uncertainty, proposed change, target (project, workflow, tooling or skill), and how a later session could tell whether it helped. Identify what should stay unchanged.

Default to recommendations. When the user authorizes fixes, use improve-agents-md for project instructions, doctor for structural gaps, and develop for changes to tooling or code as appropriate. Changes to shared skills, agent configuration, security policies or other projects require their own explicit scope and authorization. Do not install tools, change permissions or weaken checks merely to remove friction.

Follow the [documentation rules](../develop/references/documentation.md) for recording durable lessons when useful. Update existing guidance instead of accumulating retrospective reports. Recommend project-gc or code-gc for recurring or substantial accumulations of obsolete documentation or implementations. Reuse earlier findings and avoid recording transient task details as permanent rules. Verify any applied changes and report what changed, what remains proposed and how to measure improvement. Use git-workflow for authorized publication or coordinator handoff.
