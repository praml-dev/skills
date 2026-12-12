---
name: visual-pr
description: Create or improve concise visual change request descriptions for reviewers. Use when asked to prepare, describe, create, or update a pull request or merge request, or when a project workflow requires a change request description.
---

# Describe a Change Request

Explain why the change exists and the shape of the implementation.

1. Read [the PR description template](references/pr_description_template.md) and [visual outline conventions](references/show-me.md).
2. Read project AGENTS.md and applicable change request conventions. Identify the current task, branch, base branch and existing change request using git-workflow. Inspect relevant Git state through authorized tools. Resolve the hosting provider independently of the issue tracker.
3. Read the ticket, relevant task artifacts, complete diff and enough surrounding code to understand behavior and ownership. Distinguish verified facts from assumptions.
4. Draft the description using the template:
   - **Why the change:** exactly one sentence.
   - **Special things to note:** 1-3 bullets on migrations, compatibility, deliberate omissions or reviewer warnings; use None. when appropriate.
   - **Change outline:** choose the smallest useful combination of schemas, API contracts, types, pseudocode, file trees, UI component trees, call trees or data flows. Prefer diffs for existing structures and complete blocks for new structures.
   - Include relevant issue and documentation links when available. Follow mandatory project change request sections, including verification evidence, where required.
5. Publish only within the authorized project workflow. Delegate publication to git-workflow and its selected provider skill, or the coordinating agent. Never seek credentials or bypass container restrictions. Do not commit, push or create a change request merely to describe a change unless authorized by the task and project workflow. If publishing is unavailable, return the complete Markdown to the user or coordinator, clearly identifying it as a draft.
6. Keep task-specific notes in the issue or change request by default. Use project documentation for durable knowledge. Save a local description only when the project workflow requires it; do not create HumanLayer task directories.
7. Confirm publication when performed and report the change request URL, concise summary and relevant changed files. Never invent links or claim publication without confirmation.

Write concise, plain language. Omit irrelevant visual categories and avoid a file-by-file changelog.
