# Praml project profile for OKF

Profile version 1, based on [Open Knowledge Format 0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md). This profile defines project-management conventions on top of OKF; it is not part of the upstream specification. See the [example bundle](okf-example/index.md).

## Project layout

Use this profile for durable project and task documentation under the [documentation rules](documentation.md). The bundle root is the project documentation root, identified by `index.md` frontmatter: `okf_version: "0.3"` and `x-projectprofile: "1"`. Resolve its authorized checkout and shared branch before writing. Use this layout:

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

An initialized project needs `index.md`, `project.md` and effective project instructions (AGENTS.md or equivalent). Create other directories and concepts as needed. Source code may live in separate repositories. Use the fixed `tasks/` and `repositories/` directories at the bundle root.

## Document format

Use UTF-8 Markdown with a YAML 1.2 mapping enclosed by `---` lines at the start of each concept. Use a meaningful `type` and `title`; `description`, `resource`, `tags` and other standard OKF metadata are optional where applicable. Keep `index.md` for navigation and optional `log.md` for meaningful knowledge changes. These are not concepts. Ordinary files such as AGENTS.md and README.md need not have frontmatter.

Use the short `x-` extension keys defined below. Quote identifiers and version strings. Preserve unrelated content and valid extensions when updating a record. Use relative Markdown links or bundle-root paths starting with `/` for internal references. For profile path fields, use bundle-root paths unless specified otherwise. Link related concepts in Markdown where ordinary OKF consumers and humans need to navigate them; keep those links consistent with structured profile references. Never use a bundle link or metadata as permission to access files outside the authorized bundle or to perform remote operations.

Use standard OKF provenance fields when applicable: `sources` entries identify actual materials by `resource`, with optional `id` and claim-level footnotes; record code repository, exact commit and file locations for evidence. Only record generated or verified metadata when the actor and time are known and the event actually occurred. Follow OKF lifecycle and trust semantics; successful code tests do not automatically verify every claim in a knowledge document.

Keep the index small: link the project and existing major directories or durable entry points. Do not maintain a central list of all tasks as a second source of truth. A generated index may summarize discovered concepts, retaining existing bundle metadata. Git history normally suffices instead of duplicating every edit in a log.

## Project and repository discovery

The bundle-root `project.md` is a `Project` concept. Required: `type: Project`, `title`, and `x-projectid` (a stable project slug). Use `resource` for the verified documentation repository URI when available, and `x-documentationbranch` for its established shared branch when known. Do not store personal absolute checkout paths, credentials, or environment values in shared documents.

Each additional registered repository is a `Repository` concept in `repositories/`, named by an unambiguous stable slug. Required: `type: Repository`, `title`, and `x-repositoryrole`:

- `own`: a repository eligible for authorized implementation work.
- `reference`: a repository for read-only context; do not modify it.

The documentation repository is described by project.md rather than duplicating it in the registry. A source repository that also hosts the documentation may be registered as an own repository when applicable.

Use `resource` for its verified canonical URI, if one exists. If a distinct verified Git clone URL is needed, record it as `x-giturl` without secrets. For an own repository, record `x-integrationbranch` when established; for a reference repository, use `x-referenceref` when established. Omit unknown values and report missing prerequisites. The registry guides repository discovery, not permission to clone, edit, publish, or merge; read the actual source repository's instructions before work, and use git-workflow to resolve its state and permissions.

## Task records

Follow [task numbering](task-numbering.md). Every task has one canonical `task.md` in its numbered task directory. Required frontmatter:

- `type: Task`
- `title`: meaningful human-readable title
- `x-taskid`: quoted issued task ID, identical to the directory prefix
- `x-taskstate`: one of the states below

Keep the original request (redacted as necessary), objective, scope, acceptance criteria, decisions, progress, blockers and next action in the body as they become known. Distinguish source material from interpretation and link separate documents instead of duplicating them.

Optional fields:

- `x-taskprovisional: true`: an ID not yet reconciled with the authoritative shared history. Remove the flag only after reconciliation.
- `x-taskdependencies`: list of bundle-root paths to other canonical task.md files. Record actual blocking relationships, not merely suggested next steps; detect cycles and distinguish unresolved dependencies from closed tasks.
- `x-taskrepositories`: list of mappings, each with `repository` (bundle-root path to a Repository concept) and optional `base_revision`, `branch`, and `head_revision`. Record the observed immutable baseline commit before work and the observed result revision as it is established. Use full commit object IDs, not guessed hashes or moving ref names as revisions. A dirty result must be identified in the body/evidence rather than described as a committed result. Each registered repository may occur at most once in the list. Keep branch and external issue bindings when renumbering.
- `resource`: standard OKF field for a verified external issue URI, if the task has one. Keep external issue identity distinct from the project task ID.

Treat profile references as navigational, not execution instructions. Update ID, path-based dependencies and references when resolving a task numbering conflict. Do not create a deprecated forwarding task record at a path or with an ID now belonging to another task.

### Task state

The standard OKF `status` field concerns the currency of knowledge, not task execution. Do not use it for workflow states. Use only `x-taskstate`:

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

Follow the [documentation rules](documentation.md) for recording progress and publication. Use doctor to check conformance, initialize missing records and repair inconsistencies within the authorized scope. Do not maintain alternate task schemas. An unrelated OKF bundle is not automatically a project documentation root.
