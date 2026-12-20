---
name: improve-agents-md
description: Review, create or improve AGENTS.md and equivalent project instructions when asked to clarify agent guidance, reduce context overhead, or incorporate durable lessons from development.
---

# Improve project instructions

Inspect the target instructions, relevant ancestor and nested instruction files, project layout, build configuration and representative code. Respect their scope and the user's requested changes. Do not silently rewrite unrelated instruction files.

## Organize by relevance

Keep foundational context concise: project identity, important directories, stack, mandatory constraints and a reference to the project documentation root. Preserve all existing commands and their prerequisites unless the user approves removing obsolete ones. Flag unverified commands rather than inventing replacements.

Use ordinary Markdown headings and explicit narrow conditions for domain guidance. For example:

- When adding API endpoints, follow the validation pattern in the existing route implementation.
- When changing database schemas, add a migration and run the configured migration checks.

Avoid host-specific XML tags or assumptions about instruction weighting. Group related rules, not unrelated rules under broad triggers.

## Reduce noise without losing policy

Remove redundant prose and replace long examples with verified source paths. Prefer existing enforced tooling for mechanical style rules, but do not delete explicit requirements merely because they could be automated. Preserve security, authorization, licensing, data handling, compatibility, release and workflow constraints. Reference the canonical [project and repository records](../develop/references/okf-project.md) rather than repeating their metadata in instructions.

Separate durable project guidance from temporary task notes. Use scoped nested instructions or referenced documentation for substantial domain-specific detail only when the target agent supports that discovery mechanism; otherwise retain essential guidance inline. Do not introduce mandatory external dependencies.

## Review and apply

Compare the proposed instructions with the original. Identify removed, moved, added and changed requirements. Resolve contradictions with the user rather than choosing silently. Verify referenced paths and commands against available evidence. Ask before changing policy or weakening mandatory constraints.

Apply the authorized edits, preserving unrelated changes. Report the resulting paths, material changes and unresolved questions. Follow the project's contribution workflow; do not publish or merge without authorization.
