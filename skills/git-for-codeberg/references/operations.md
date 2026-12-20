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

## Forgejo-specific considerations

Use repository-scoped issue and PR numbers. Discover review, inline-comment and draft capabilities supported by the instance. Determine whether it uses Forgejo Actions, external CI or neither rather than assuming checks exist.

Forgejo-specific operations follow the [shared collaboration rules](../../git-workflow/references/capabilities.md).
