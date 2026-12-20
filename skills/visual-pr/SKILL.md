---
name: visual-pr
description: Prepare or improve concise visual pull request or merge request descriptions for reviewers.
---

# Describe a change request

Read project instructions, use git-workflow to resolve the task, branch, base and existing change request, and inspect relevant documents and the complete diff.

Preserve mandatory project sections; organize the relevant content around:

- **Why:** problem and intended outcome; link the task and relevant documents.
- **Change outline:** smallest useful visual of the changed contracts, types, structure or flow. Load [show-me](../show-me/SKILL.md) when useful; prefer focused diffs for existing structures and complete views for new ones. Use inline Markdown and supported renderers; link only accessible artifacts.
- **Verification:** actual checks, results, risks or remaining acceptance work.
- **Reviewer notes:** warnings, migrations, constraints or deliberate omissions only when relevant.

Return a complete draft or publish an authorized description update via git-workflow. Do not create a request, commit or push merely to describe a change. Save local copies only if project conventions require them. Report the confirmed URL when published.
