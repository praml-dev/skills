# Verification evidence

Choose relevant checks: compilation, unit tests, integration tests, end-to-end tests, static analysis, formatting, compatibility, migrations and manual acceptance. For documentation-only changes, check links, consistency and applicable formatting rather than automatically running unrelated builds.

Record the revision, environment and relevant configuration. For each check record the command or check identifier, scope, outcome and concise evidence. Avoid exposing secrets or sensitive logs.

| Status | Meaning |
|---|---|
| Passed | Executed and observed the expected successful outcome |
| Failed | Executed and observed a failure |
| Blocked | Could not execute because a prerequisite was unavailable |
| Skipped | Deliberately not executed; explain why |
| Pending | Awaiting execution, remote completion or manual confirmation |
| Not applicable | Irrelevant to the change; explain when useful |

A command that executes no expected tests does not establish test success. Distinguish inspected tests from executed tests. Record retry history and relevant baseline evidence.

Summarize the result as verified for the stated scope, failed, or incomplete. Explicitly identify uncovered acceptance criteria and residual risks. Do not claim release readiness if mandatory checks remain unresolved.
