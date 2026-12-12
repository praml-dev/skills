# GitLab capability mapping

Use the authorized connector's actual schema. CLI examples assume glab is installed and authenticated for the selected instance. Verify supported flags against the installed version. Use explicit project selectors with the full namespace and host where supported; never rely on an unrelated checkout.

| Capability | GitLab object | CLI example |
|---|---|---|
| Read issue | Issue | glab issue view IID -R PROJECT |
| Create issue | Issue | glab issue create -R PROJECT --title TITLE --description BODY |
| Update issue | Issue | glab issue update IID -R PROJECT --description BODY |
| Read change request | Merge request | glab mr view IID -R PROJECT |
| Create change request | Merge request | glab mr create -R PROJECT --source-branch SOURCE --target-branch TARGET --title TITLE --description BODY |
| Update change request | Merge request | glab mr update IID -R PROJECT --description BODY |
| Comment | Issue or merge request note | glab issue note IID or glab mr note IID, with -R PROJECT --message BODY |
| Read checks | Pipelines and jobs | glab ci list -R PROJECT; inspect the matching pipeline and jobs |
| Review | Merge request discussion | Use supported review/discussion capabilities or return anchored findings |

## Merge requests and reviews

Distinguish project-scoped IIDs from global IDs. Confirm the published source revision and target project/branch, especially for forks. Verify cross-project targeting explicitly before creating an MR. Check existing requests to avoid duplicates. Honor draft preference and project templates.

Review the actual diff and head revision. Use inline discussions when supported, otherwise provide anchored findings. Approval and requests for changes require authorization; do not approve your own changes or treat a note as approval. Do not assume approval rules or features are identical across GitLab editions.

## Pipelines and publication

Match pipeline results to the intended commit and MR context; distinguish branch, merge request and merged-results pipelines. Report pending, manual, skipped, canceled and failed jobs accurately. An empty pipeline list is not success.

Use git-workflow for local Git and branch publication. For connector-only changes, prefer atomic multi-file commits if supported and preserve concurrent edits. Merge only with explicit authorization, the requested strategy and verified head revision; respect protected branches, approvals, merge trains and required checks. Do not bypass them.

## Handoff

If a capability is unavailable, return instance, project, operation, IID or source/target branches, expected revision, draft content and evidence. Never claim publication or approval without provider confirmation.
