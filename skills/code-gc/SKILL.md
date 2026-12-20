---
name: code-gc
description: Find and remove implementations superseded by later tasks, cancelled work or changed decisions. Use to retire abandoned implementations, dead paths, obsolete feature flags, shims, tests or dependencies during development or focused code cleanup.
---

# Code garbage collection

Prefer removing a superseded implementation over accumulating alternatives. Read project instructions, current requirements, applicable task records and architecture decisions. Inspect the actual source revision, pending changes and relevant history. Keep task-local cleanup within the current change; treat unrelated candidates separately.

## Identify obsolete code

- Trace earlier tasks and decisions to their implementation. Compare with current accepted behavior and subsequent decisions; completion or age of a task alone is not evidence that its code is obsolete.
- Look for abandoned experiments, superseded implementations, unreachable branches, wrappers, obsolete flags, duplicate paths, unused classes and methods, dependencies, tests, scripts and configuration.
- Follow callers and entry points across relevant repositories and supported execution paths. Check build tooling, generated code, reflection, dependency injection, discovery, serialized data, external consumers and deployment requirements where applicable. A missing static reference or passing test suite alone is not proof of disuse.
- Identify compatibility obligations for public APIs, protocols, schemas, persisted data, supported versions and external integrations. Remove compatibility shims only when their obligation has ended or the breaking change is authorized.

## Remove

Delete code conclusively made unnecessary by the authorized task or decision, including now-unused imports, dependencies, flags, wiring, configuration and tests of explicitly retired behavior. Do not remove tests of still-required behavior or weaken assertions. Update surviving callers, tests and documentation; prefer localized deletion over unrelated rewrites. Preserve valid behavior, security controls and migration history needed by supported installations.

For broader cleanup, report candidates with evidence, affected paths, potential consumers and risks; remove only within authorized scope. Leave uncertain or externally dependent code in place pending a decision. Do not discard other work or delete user data.

Use verify for relevant regression, build and integration checks when standalone or pass them to the orchestrating workflow. Record superseding decisions, removed behavior and remaining compatibility obligations under the [documentation rules](../develop/references/documentation.md). Use project-gc for superseded documentation. For standalone cleanup that changes code, follow [git-workflow](../git-workflow/SKILL.md#deliver-changes) for delivery; otherwise leave delivery to the coordinating workflow. Separate unrelated cleanup.
