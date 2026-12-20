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

## GitHub-specific considerations

Use GitHub PR reviews for anchored findings when supported, rather than ordinary comments for review state. Use workflow run links as evidence for matching checks. Consult visual-pr for change descriptions when appropriate.

GitHub-specific operations follow the [shared collaboration rules](../../git-workflow/references/capabilities.md).
