# Repository instructions

Write portable skills in English. Keep core instructions agent-independent and document integrations separately.

## Mandatory third-party license review

Before importing or updating an external skill, inspect the license at the exact upstream revision, including file-level exceptions, scripts, assets and dependencies. Verify redistribution and modification rights and lawful combined distribution with MIT-licensed original content. Preserve required copyright, license and notice texts; never assume third-party content is relicensed by the root LICENSE. Record upstream URL, commit, SPDX license, imported paths, modifications and obligations in THIRD_PARTY_NOTICES.md and the skill's UPSTREAM.md. Include the applicable upstream license in each imported skill. Stop if licensing is absent, ambiguous or incompatible. Repeat review on every update. Never automatically import unreviewed content.

## Initial skill imports

Do not run smoke tests during initial imports of upstream skills. Do not mention smoke tests or their absence in UPSTREAM.md or README.md. License and provenance review remain mandatory.

## Project documentation repositories

Support an optional, project-specific documentation repository declared in the project's AGENTS.md or equivalent project configuration. Treat its URL, checkout path, document layout and publication rules as project settings, not hard-coded skill defaults. Research, planning, design, implementation and handover skills must honor the configured documentation destination. If none is configured, use project documentation for durable knowledge and issues or change requests for task notes when available. Temporary artifacts are optional. Respect repository instructions, authorization and sandbox boundaries; hand off documents when the destination is inaccessible. Do not assume a particular Git hosting provider.

## Contribution workflow

Create a dedicated branch and pull request for each coherent change. Prefer atomic multi-file commits. Leave merging to the maintainer; do not commit directly to main or rewrite its history without explicit authorization.

## Provider-neutral skills

Delegate Git operations and hosted collaboration to git-workflow. Keep provider-specific commands, authentication and API details in provider skills. Resolve issue trackers and CI independently. Preserve draft and coordinator handoff when publication is unavailable.
