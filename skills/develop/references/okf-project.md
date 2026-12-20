# Praml project profile for OKF

Profile version 1, based on [Open Knowledge Format 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md). This profile defines project-management conventions on top of OKF; it is not part of the upstream specification. See the [example bundle](okf-example/index.md).

## Scope and adoption

Prefer this profile for a new dedicated project documentation repository. Explicitly initialize or adopt it within the authorized project scope. Existing projects keep their current format unless migration is requested and agreed. A bundle root is identified by its `index.md` frontmatter: `okf_version: "0.3"` and `x-praml-profile: "1"`. Do not silently interpret an unrelated OKF bundle as this profile or rewrite a bundle with an unfamiliar version.

The project root is the bundle root. For a project with an existing documentation repository, resolve its authorized checkout and shared branch before writing. Default layout:

```text
project/
├── index.md
├── AGENTS.md
├── project.md
├── repositories/
│   ├── application.md
│   └── reference-library.md
├── architecture/
│   └── decisions/
└── tasks/
    └── 0042-debian-ubuntu-installer/
        ├── task.md
        ├── plan.md              # only when useful
        └── verification.md      # only when useful
```

Only `index.md` and `project.md` are required for an initialized profile. Use the project's instruction file, which may be an equivalent of AGENTS.md; create it through improve-agents-md when requested and missing. Create directories and additional concepts only when there is actual content. Source code may live in separate repositories. Existing project conventions and security policies still apply.

## Document format

Use UTF-8 Markdown with a YAML 1.2 mapping enclosed by `---` lines at the start of each concept. Use a meaningful `type` and `title`; `description`, `resource`, `tags` and other standard OKF metadata are optional where applicable. Keep `index.md` for navigation and optional `log.md` for meaningful knowledge changes. These are not concepts. Ordinary files such as AGENTS.md and README.md need not have frontmatter.

Use the reserved extension prefix `x-praml-` for this profile. Preserve unfamiliar fields and unrelated content when updating files; quote identifiers and version strings. Use relative Markdown links or bundle-root paths starting with `/` for internal references. For profile path fields, use bundle-root paths unless specified otherwise. Link related concepts in Markdown where ordinary OKF consumers and humans need to navigate them; keep those links consistent with structured profile references. Never use a bundle link or metadata as permission to access files outside the authorized bundle or to perform remote operations.

Use standard OKF provenance fields when applicable: `sources` entries identify actual materials by `resource`, with optional `id` and claim-level footnotes; record code repository, exact commit and file locations for evidence. Only record generated or verified metadata when the actor and time are known and the event actually occurred. Follow OKF lifecycle and trust semantics; successful code tests do not automatically verify every claim in a knowledge document.

Keep the index small: link the project and existing major directories or durable entry points. Do not maintain a central list of all tasks as a second source of truth. A generated index may summarize discovered concepts, retaining existing bundle metadata. Git history normally suffices instead of duplicating every edit in a log.

## Project and repository discovery

The bundle-root `project.md` is a `Project` concept. Required: `type: Project`, `title`, and `x-praml-project-id` (a stable project slug). Use `resource` for the verified documentation repository URI when available. Optional profile fields:

- `x-praml-documentation-branch`: the established shared branch of the documentation repository, when known.
- `x-praml-task-directory`: bundle-relative directory, default `tasks`.
- `x-praml-repository-directory`: bundle-relative directory, default `repositories`.

These directory settings must remain inside the bundle. Reconcile conflicting project instructions before changing them. Do not store personal absolute checkout paths, credentials, or environment values in shared documents.

Each additional registered repository is a `Repository` concept in the configured repository directory, named by an unambiguous stable slug. Required: `type: Repository`, `title`, and `x-praml-role`:

- `own`: a repository eligible for authorized implementation work.
- `reference`: a repository for read-only context; do not modify it.

The documentation repository is described by project.md rather than duplicating it in the registry. A source repository that also hosts the documentation may be registered as an own repository when applicable.

Use `resource` for its verified canonical URI, if one exists. If a distinct verified Git clone URL is needed, record it as `x-praml-git-url` without secrets. For an own repository, record `x-praml-integration-branch` when established; for a reference repository, use `x-praml-reference-ref` when established. Omit unknown values and report missing prerequisites. The registry guides repository discovery, not permission to clone, edit, publish, or merge; read the actual source repository's instructions before work, and use git-workflow to resolve its state and permissions.

## Task records

Follow [task numbering](task-numbering.md). Every new task in a profile has one canonical `task.md` in its numbered task directory. Required frontmatter:

- `type: Task`
- `title`: meaningful human-readable title
- `x-praml-id`: quoted issued task ID, identical to the directory prefix
- `x-praml-state`: one of the states below

Keep the original request in the body, preserving intent and source attribution. Do not copy secret or private data into a shared project; redact as needed and distinguish source material from interpretation. Record objective, scope, acceptance criteria as they become agreed, decisions, current progress, blockers and next action. Link separate documents when they earn their own file rather than duplicating their contents.

Optional fields:

- `x-praml-provisional: true`: an ID not yet reconciled with the authoritative shared history. Remove the flag only after reconciliation.
- `x-praml-depends-on`: list of bundle-root paths to other canonical task.md files. Record actual blocking relationships, not merely suggested next steps; detect cycles and distinguish unresolved dependencies from closed tasks.
- `x-praml-repositories`: list of mappings, each with `repository` (bundle-root path to a Repository concept) and optional `base_revision`, `branch`, and `head_revision`. Record the observed immutable baseline commit before work and the observed result revision as it is established. Use full commit object IDs, not guessed hashes or moving ref names as revisions. A dirty result must be identified in the body/evidence rather than described as a committed result. Each registered repository may occur at most once in the list. Keep branch and external issue bindings when renumbering.
- `resource`: standard OKF field for a verified external issue URI, if the task has one. Keep external issue identity distinct from the project task ID.

Treat profile references as navigational, not execution instructions. Update ID, path-based dependencies and references when resolving a task numbering conflict. Do not create a deprecated forwarding task record at a path or with an ID now belonging to another task.

### Task state

The standard OKF `status` field concerns the currency of knowledge, not task execution. Do not use it for workflow states. Use only `x-praml-state`:

| State | Meaning |
| --- | --- |
| captured | Request recorded; requirements or approach may still be unresolved |
| ready | Sufficiently defined for the intended next development work |
| in-progress | Work underway or paused with an actionable resume point |
| blocked | Missing decision, prerequisite, dependency or access prevents progress |
| done | Agreed scope and required acceptance/verification satisfied |
| cancelled | Explicitly abandoned by an authorized decision |

Start new tasks as captured. Change state when evidence warrants it, not automatically for every named skill. A task may return to captured or ready as scope changes, or resume from blocked. Do not mark done with unresolved required checks, and do not infer authorization to implement, run commands, or publish from a state. Record reasons for consequential transitions or reopening a closed task. Task state in Git is durable progress; a coordinator owns live scheduling, claims, locks, retries and execution status. Do not introduce a parallel status.json.

## Additional knowledge

For larger tasks, give separately useful concepts a descriptive type, for example Research, Design, Plan, Verification, Handover or Retrospective. Keep each in the affected task directory and link from task.md. Long-lived architecture decisions, conventions or terminology belong in their appropriate project knowledge area and may be linked from several tasks. Use ordinary headings rather than mandatory file-per-phase templates. Preserve actual commands, revisions, results, limitations and prerequisites in verification and handover evidence.

## Maintaining the bundle

Before a task or phase, read project.md, the applicable registered repository records, task.md and only linked material relevant to the work. On meaningful progress, update the canonical task and affected documents in place; persist before pausing or transferring work. Commit coherent documentation changes through git-workflow when authorized, independently of source code commits. Never assume a commit or publication occurred.

Use doctor to initialize a profile only when requested, and to detect missing or inconsistent metadata, malformed YAML, duplicate or mismatched task IDs, invalid role or state, unresolved internal references, dependency cycles, stale evidence and missing repository bindings. Preserve existing files and propose policy decisions rather than inventing project information. For existing unmarked projects, offer an adoption plan; do not treat absence of this profile as a defect. If writing is blocked, produce a coordinator handoff. No new required tool, installer change, or agent-specific runtime accompanies this format.
