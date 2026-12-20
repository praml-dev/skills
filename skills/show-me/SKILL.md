---
name: show-me
description: Help the user understand software visually with concise diagrams, code-shape sketches and focused HTML artifacts. Use when explicitly asked to show, visualize, sketch or diagram architecture, behavior or changes.
---

# Visual explanations

Pick the smallest view that makes the key point clear:

- Logic or state transitions: pseudocode or a flow diagram.
- Runtime control flow: call tree or sequence diagram.
- Structure and ownership: shallow file, component or module tree with meaningful labels.
- Contracts and data: concise types, schemas or data-flow diagrams.

Prefer focused diffs when showing changes to an existing structure; use a complete view when most of it is new, context is necessary or the user needs a copyable result. Place short explanations next to the relevant visual. Choose only the calls, files, states and boundaries that clarify the current question.

Use Mermaid only if the target renderer supports it; otherwise use fenced text. For complex visual UI, layout or concepts unsuitable for text diagrams, create a focused self-contained HTML artifact, using relevant labels and data, suitable styling and responsive layout. Avoid external dependencies. Save to an authorized project or temporary destination and return its path or accessible link. Preview only when supported and requested; do not commit transient visuals unless authorized or required.

Do not overwhelm the reader with alternative views that convey the same information.
