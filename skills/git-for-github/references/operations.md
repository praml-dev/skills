# GitHub capability mapping

Use the selected authorized connector's actual schema. CLI examples below assume gh is already installed and authenticated for the selected host. Substitute explicit repository and identifiers; for enterprise hosts use the supported HOST/OWNER/REPO repository selector. Do not embed credentials in commands.

| Capability | GitHub object | CLI example |
|---|---|---|
| Read issue | Issue | gh issue view NUMBER -R OWNER/REPO |
| Create issue | Issue | gh issue create -R OWNER/REPO --title TITLE --body-file FILE |
| Update issue | Issue | gh issue edit NUMBER -R OWNER/REPO --body-file FILE |
| Read change request | Pull request | gh pr view NUMBER -R OWNER/REPO |
| Create change request | Pull request | gh pr create -R OWNER/REPO --base BASE --head HEAD --title TITLE --body-file FILE |
| Update change request | Pull request | gh pr edit NUMBER -R OWNER/REPO --body-file FILE |
| Comment | Issue or pull request | gh issue comment NUMBER or gh pr comment NUMBER, with -R OWNER/REPO --body-file FILE |
| Read checks | PR checks | gh pr checks NUMBER -R OWNER/REPO |
| Review | Pull request review | gh pr review NUMBER -R OWNER/REPO --comment --body-file FILE |

## Pull requests and reviews

Confirm the source branch is published and the target repository and base branch are correct. For forks, explicitly resolve the head owner and repository. Use draft mode when requested. Check for an existing PR before creating another. Use project templates and visual-pr when available.

Read the diff and reviewed head revision before submitting a review. Use connector support for inline findings when available; otherwise provide a clearly anchored review summary. Do not submit approval or request changes unless authorized. Do not approve your own changes or treat a comment as an approval.

## Checks and publication

Distinguish queued, running, skipped, failed and successful checks. Read checks for the intended revision; do not infer success from an empty list. Use workflow run links when available.

Use git-workflow for local Git and branch publication. For connector-only changes, prefer atomic tree/commit operations when supported, followed by an authorized branch update. Preserve concurrent changes; use expected-head checks where available.

Merge only when explicitly authorized by project policy and the user, using the requested strategy and verified head revision. Do not bypass required checks, reviews or branch protection. Report the resulting merge state and revision; otherwise leave the request open.

## Handoff

If a capability is unavailable, return the repository, operation, issue/PR identifier or source and target branches, expected revision, draft content and evidence. Do not claim publication succeeded until the provider confirms it.
