# Forgejo capability mapping

Use the selected connector's actual schema or the instance's documented API. An existing configured tea or other compatible CLI may be used only after checking its version, supported commands and target instance. Do not assume every Forgejo feature is exposed by that CLI. Never embed credentials in commands.

| Capability | Forgejo object |
|---|---|
| Read/create/update issue | Repository issue |
| Read/create/update change request | Pull request |
| Comment | Issue or pull request comment |
| Review | Pull request review and optional inline comments |
| Approve/request changes | Explicit review state, when supported |
| Read checks | Commit statuses, Actions runs or external CI |
| Publish branch | Git remote branch |
| Merge | Pull request merge using supported strategy |

## Issues and pull requests

Use repository-scoped numbers and canonical links. Confirm the source revision is published, resolve fork ownership and target branch, and check for an existing request before creation. Respect templates and draft preference; report when draft mode is unsupported rather than silently publishing a ready-for-review request.

Inspect the actual diff and head revision before reviewing. Use supported inline anchors or return anchored findings. Approval and requests for changes require authorization. Do not approve your own changes or treat ordinary comments as approvals.

## Checks and publication

Determine whether the instance uses Forgejo Actions, external CI or neither. Match status evidence to the intended revision. Distinguish pending, skipped, canceled, failed and successful results. An absent status is not a successful check.

Use git-workflow for local Git and branch publication. For connector-only changes, prefer atomic multi-file commits where supported and preserve concurrent edits. Merge only with explicit authorization, verified head and requested supported strategy. Respect protected branches, required reviews and checks; do not bypass them.

## Handoff

Return instance, repository, operation, issue/PR number or source and target branches, expected revision, draft content and evidence when a capability is unavailable. Never claim publication, review or merge without confirmation.
