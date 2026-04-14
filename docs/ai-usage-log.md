# AI Usage Log

## 2026-04-14 — Initial log

### High-level prompts used
- “Go through the project and make sure you understand.”
- “Map out what works and doesn’t in table form.”
- “Break into 3 parts: setup/bootstrap, app MVP, tests/lint.”
- “Continue” updates for parallel execution and integration.
- “Address quirks: completed items non-edit/delete, active filter visibility, seed persistence.”
- “Create persistent deliverables docs and keep them updated.”

### Where AI helped
- Rapid repo triage and issue inventory across bootstrap, CRUD logic, and quality gates.
- Structured prioritization into phased tracks (stability first, correctness second, quality third).
- Refactor drafting for safer storage boundaries and immutable CRUD updates.
- Test/lint scaffolding setup (`Vitest`, Testing Library, ESLint) and baseline coverage for storage + app flows.
- Documentation synthesis into interview-ready notes with rationale and open items.

### Where AI output was corrected
- Corrected CRUD behavior to respect the completed-item rule (completed todos cannot be edited/deleted).
- Corrected delete semantics from inverted filtering to actual remove behavior.
- Corrected UX ambiguity by surfacing active filter state in the UI.
- Corrected seeding logic so baseline data is restored only when appropriate, not blindly every load.

### 2026-04-14 — Follow-up update (latest)

Additional user-reported quirks addressed:
- Completed todo lock: AI-assisted update disabled `Edit`/`Delete` in the item UI and preserved app-level guards.
- Active filter visibility: AI-assisted update added stronger active-state styling and a visible “Showing `<filter>`” status line.
- Seed persistence behavior: AI-assisted update added a lightweight user-action flag so seed data is restored only before first user CRUD action.

### Current command-backed status
- `npm run build` ✅
- `npm run lint` ✅
- `npm run test` ✅ (2 files, 4 tests)

### Open Items
- Core regression tests for completed-item lock, active-filter visibility, and user-action-gated reseeding are now in place; expand only for deeper edge-case breadth if needed.
- Keep this log append-only with dated updates as new changes land.

## 2026-04-14 — Quick update (latest)

AI-assisted follow-up delivered additional tests for:
- Completed-item edit/delete lock behavior.
- Active-filter visibility status text.
- Seed persistence with and without user-action flag.

Current command-backed status:
- `npm run test` ✅ (2 files, 7 tests)
- `npm run lint` ✅
- `npm run build` ✅

## 2026-04-14 — 3-minute senior audit

Time-boxed process:
- Triage: rapid scan of diffs + tests to isolate highest-risk runtime/UX issues.
- High-risk fixes: prioritized completed-item action lock, active filter visibility, and seeded-data restore behavior.
- Validate: reran full checks and verified targeted quirk coverage.

Audit findings now addressed:
- Completed items cannot be edited/deleted (UI disablement + app-level guards).
- Active filter visibility is explicit via active button styling and “Showing `<filter>`” status.
- Manual seeded-data restore is available and backed by storage helpers + user-action flag logic.
- Shared todo model/helpers were extracted into [todo.ts](/Users/TT/react-best-practices-interview/src/todo.ts) to reduce duplication.
- Dead globals module was removed ([globals.ts](/Users/TT/react-best-practices-interview/src/globals.ts)).

Current command-backed status:
- `npm run test` ✅ (2 files, 9 tests)
- `npm run lint` ✅
- `npm run build` ✅

Remaining risks:
- Mixed legacy todo schema is normalized dynamically but not fully migrated.
- TS strictness remains intentionally loose, so some type regressions may slip through.
- Persistence relies on localStorage only (no cross-tab conflict handling).
