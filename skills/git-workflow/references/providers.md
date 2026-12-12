# Provider selection

Resolve the operation's target repository first. Prefer explicit project configuration, then the relevant remote and known provider identity. Recognize public GitHub, GitLab and Codeberg hostnames; custom domains require configuration or reliable evidence. A remote name alone does not identify a provider.

For forks, distinguish source and destination repositories and branches. With multiple plausible remotes, ask before publishing. Do not assume the default branch is the integration branch.

Example project instructions (human-readable, not a required schema):

- Git hosting provider: GitLab
- Source remote: origin
- Integration remote: upstream
- Integration branch: main
- Issue tracker: separate service
- CI: separate service
- Publication: maintainer merges change requests

Select git-for-github, git-for-gitlab or git-for-codeberg when available and appropriate. Other providers may implement the same capability contract. Plain Git and unknown providers retain local Git functionality; do not guess API endpoints or provider commands.

Resolve issue tracker and CI independently of Git hosting. Use only authorized tools and accounts. In credential-free workers, delegate remote operations to an authorized coordinator or return drafts. Never bypass network restrictions or request secrets merely to complete publication.
