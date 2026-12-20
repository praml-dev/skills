# Provider selection

Resolve the operation's target repository first. Prefer explicit project configuration, then the relevant remote and known provider identity. Recognize public GitHub, GitLab and Codeberg hostnames; custom domains require configuration or reliable evidence. A remote name alone does not identify a provider.

For forks, distinguish source and destination repositories and branches. With multiple plausible remotes, ask before publishing. Do not assume the default branch is the integration branch.

Use the project repository records for verified repository identities and shared branches, and repository-specific instructions for remote mapping, provider and publication policy. Resolve discrepancies before publishing.

Select git-for-github, git-for-gitlab or git-for-codeberg when available and appropriate. Other providers may implement the same capability contract. Plain Git and unknown providers retain local Git functionality; do not guess API endpoints or provider commands.

Resolve issue tracker and CI independently of Git hosting. Apply the [capability contract](capabilities.md) to remote operations.
