# Codebase Index

At the start of every session, read `docs/INDEX.md` before exploring source files.

## Codebase Index — Auto-Update Rules

After completing any feature or bugfix, update only the docs sections that changed:
- `docs/architecture.md` — if modules were added, removed, or restructured
- `docs/implementation.md` — if key functions changed, bugs were fixed, or tests were added
- `docs/patterns.md` — if new patterns or anti-patterns emerged
- `docs/decisions.md` — if an architectural decision was made (gate: "was this a real choice with tradeoffs?")
- `docs/changelog.md` — always: append a dated entry summarising what changed

Do not rewrite whole doc files — edit only the sections corresponding to changed modules.
