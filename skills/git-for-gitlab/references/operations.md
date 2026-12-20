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

## GitLab-specific considerations

Distinguish project-scoped IIDs from global IDs; verify cross-project MR targeting. Review/discussion and approval capabilities vary by instance and edition. Distinguish branch, merge request and merged-results pipelines when matching jobs to an MR. Respect merge trains when applicable.

GitLab-specific operations follow the [shared collaboration rules](../../git-workflow/references/capabilities.md).
