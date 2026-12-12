---
name: visual-pr
description: Create or improve concise visual pull request descriptions for reviewers. Use when asked to prepare, describe, create, or update a pull request, or when a project workflow requires a PR description.
---

# Describe a Pull Request

Explain why the change exists and the shape of the implementation.

1. Read [the PR description template](references/pr_description_template.md) and [visual outline conventions](references/show-me.md).
2. Read project AGENTS.md and applicable PR conventions. Identify the current task, branch, base branch and existing PR using available authorized tools. Inspect git status and relevant commits. Do not assume GitHub CLI or credentials are available.
3. Read the ticket, relevant task artifacts, complete diff and enough surrounding code to understand behavior and ownership. Distinguish verified facts from assumptions.
4. Draft the description using the template:
   - **Why the change:** exactly one sentence.
   - **Special things to note:** 1-3 bullets on migrations, compatibility, deliberate omissions or reviewer warnings; use None. when appropriate.
   - **Change outline:** choose the smallest useful combination of schemas, API contracts, types, pseudocode, file trees, UI component trees, call trees or data flows. Prefer diffs for existing structures and complete blocks for new structures.
   - Include relevant issue and documentation links when available. Follow mandatory project PR sections, including verification evidence, where required.
5. Publish only within the authorized project workflow. Use available GitHub tools, CLI or the coordinating agent. Never seek credentials or bypass container restrictions. Do not commit, push or create a PR merely to describe a change unless authorized by the task and project workflow. If publishing is unavailable, return the complete Markdown to the user or coordinator, clearly identifying it as a draft.
6. Keep task-specific notes in the issue or PR by default. Use project documentation for durable knowledge. Save a local description only when the project workflow requires it; do not create HumanLayer task directories.
7. Confirm publication when performed and report the PR URL, concise summary and relevant changed files. Never invent links or claim publication without confirmation.

Write concise, plain language. Omit irrelevant visual categories and avoid a file-by-file changelog.
