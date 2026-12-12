# Provider-neutral collaboration contract

This is a semantic contract, not an executable API or required machine-readable schema. Provider skills map supported operations to authorized tools and native terminology.

| Capability | Inputs | Expected result |
|---|---|---|
| Read issue | Tracker, issue ID | Title, body, state, link |
| Create/update issue | Tracker, content, target ID if updating | ID, link, confirmed state |
| Read change request | Repository, request ID | Source/target, revisions, state, link |
| Create/update change request | Source and target repository/branch, title, description, draft preference | ID, link, confirmed state |
| Comment | Target kind and ID, content | Comment ID/link or confirmation |
| Review | Request ID, reviewed revision, findings, optional file/line anchors | Review result or draft |
| Approve/request changes | Request ID, reviewed revision, explicit authorization | Confirmed review state |
| Read checks | Repository, revision or request ID | Check names, status, links |
| Publish branch | Remote, branch, revision, authorization | Confirmed remote revision |
| Merge | Request ID, expected revision, authorized strategy | Confirmed merge result |

Use stable identifiers and canonical links when available. Keep source and target explicit. Distinguish observed state from intended action. Never claim an approval, merge or check passed without confirmation. Treat unsupported capabilities as unavailable, not successful.

When access is missing, return a handoff containing target, intended operation, draft content, source revision, relevant evidence and required authorization. Do not automatically retry with another identity or bypass restrictions.

Generic workflow skills should request these capabilities rather than embedding provider-specific CLI/API calls. Provider skills own authentication mechanisms, API details and native terminology. External issue trackers and CI services may supply capabilities independently.
