# Interview Notes

## 2026-04-14 — Initial deliverables pass

### Scope checked
- Reviewed current working tree changes with `git status --short` and `git diff`.
- Reviewed app/bootstrap/storage/component updates in `src/`.
- Reviewed quality-gate setup and tests in `package.json`, `eslint.config.js`, `vitest.config.ts`, and `src/__tests__/`.
- Ran checks:
- `npm run build` ✅
- `npm run lint` ✅
- `npm run test` ✅

### 1) Short issue report

| Issue found | Why it matters | Status |
|---|---|---|
| Storage parsing and bootstrap were crash-prone (`JSON.parse` / direct localStorage assumptions). | App could fail on bad/missing storage data and create brittle startup behavior. | Fixed in [storage.ts](/Users/TT/react-best-practices-interview/src/storage.ts) and [main.tsx](/Users/TT/react-best-practices-interview/src/main.tsx). |
| Delete logic previously kept matching todos instead of removing them. | Core CRUD correctness bug; users cannot trust destructive actions. | Fixed in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx). |
| State updates were mutation-heavy (`push`, direct object edits). | Mutation increases regression risk and makes state reasoning harder. | Refactored to functional immutable updates in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx). |
| Mixed legacy todo shapes were handled inconsistently (`id/_id/identifier`, `title/name/text`, `completed/done/isDone`). | Inconsistent behavior across search/toggle/edit/delete and persistence. | Normalization helpers added in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx), [TodoItem.tsx](/Users/TT/react-best-practices-interview/src/components/TodoItem.tsx), [TodoList.tsx](/Users/TT/react-best-practices-interview/src/components/TodoList.tsx). |
| Completed-item action rules were unclear. | Business rule mismatch causes UX inconsistency and accidental edits/deletes. | Fixed: completed todos cannot be edited/deleted in [TodoItem.tsx](/Users/TT/react-best-practices-interview/src/components/TodoItem.tsx) and guarded in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx). |
| Active filter visibility was weak. | Users could not confidently tell current view/filter mode. | Fixed with active button styling + “Showing {filter}” indicator in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx). |
| Seed data could feel inconsistent across runs. | Interview baseline data should remain available unless user explicitly acts. | Addressed with `ensureSeedData` + user-action flag in [storage.ts](/Users/TT/react-best-practices-interview/src/storage.ts). |

### Fix order rationale
- Fixed crash-risk and data-boundary issues first (bootstrap/storage safety) to stabilize runtime.
- Fixed core CRUD correctness next (delete + immutable updates) because these affect user trust most.
- Applied UX/business-rule fixes next (completed-item lock, visible active filter, seed persistence semantics).
- Added quality gates after behavior stabilization (test/lint setup) to prevent regressions.

### 2) Refactor summary (reliability + maintainability)
- Added defensive storage helpers with safe fallbacks and explicit seeding behavior.
- Replaced mutable state operations with immutable functional updates in app-level CRUD handlers.
- Introduced local typed helpers for id/text/completion resolution to handle mixed legacy schemas.
- Added guardrails for blank add/edit submissions and for missing ids.
- Improved rendering stability with id-based keys and clearer empty-state messaging.
- Removed misleading duplicated module/global count displays from UI footer.

### 3) Test coverage summary (key CRUD + edge cases)

Current tests:
- [storage.test.ts](/Users/TT/react-best-practices-interview/src/__tests__/storage.test.ts)
- Invalid JSON returns `[]`.
- Non-array payload triggers reseed.
- [app.test.tsx](/Users/TT/react-best-practices-interview/src/__tests__/app.test.tsx)
- Covers add/toggle/edit/delete/search flows across legacy shapes.

Latest run:
- `npm run test` result: 2 files passed, 4 tests passed.
- `npm run lint` result: passed.
- `npm run build` result: passed.

### 2026-04-14 — Quirks follow-up (latest)

User-reported quirks and resolution:
- Completed todos cannot be edited or deleted: addressed in UI by disabling `Edit`/`Delete` for completed items in [TodoItem.tsx](/Users/TT/react-best-practices-interview/src/components/TodoItem.tsx), with app-level guards in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx).
- Active filter visibility: addressed with active filter button styling and visible “Showing `<filter>`” indicator in [App.tsx](/Users/TT/react-best-practices-interview/src/App.tsx).
- Seeded data persistence: addressed with `ensureSeedData` + lightweight user-action flag so reseeding occurs only when empty data appears before any user CRUD action in [storage.ts](/Users/TT/react-best-practices-interview/src/storage.ts).

### Open Items
- Existing regression tests now cover completed-item lock, active-filter status, and user-action-gated reseeding; expand only if deeper edge-case breadth is desired.
- Optional follow-up: tighten TypeScript strictness (`strict`, `noImplicitAny`) in a separate hardening pass.

## 2026-04-14 — Validation + test expansion update

New tests added for the user-reported quirks:
- Completed todos cannot be edited/deleted.
- Active filter visibility text/status.
- Seed persistence behavior with and without the user-action flag.

Current validation:
- `npm run test` ✅ (2 files, 7 tests)
- `npm run lint` ✅
- `npm run build` ✅

## 2026-04-14 — 3-minute senior audit

Process (time-boxed):
- Triage: scanned current diffs/tests to confirm behavior and risk hotspots.
- High-risk fixes first: locked completed-item actions, clarified active-filter state, and hardened seed restore behavior with user-action gating.
- Validate: ran full quality gates and checked targeted quirk tests.

Findings addressed now:
- Completed items edit/delete lock enforced in UI and app handlers.
- Active filter visibility is explicit via button state + “Showing `<filter>`” indicator.
- Manual seed restore is available (`Restore Seed Data`) and backed by storage restore helpers.
- Shared todo model/helpers were extracted to [todo.ts](/Users/TT/react-best-practices-interview/src/todo.ts) to reduce duplication across app/components.
- Dead globals module removed ([globals.ts](/Users/TT/react-best-practices-interview/src/globals.ts)).

Validation snapshot:
- `npm run test` ✅ (2 files, 9 tests)
- `npm run lint` ✅
- `npm run build` ✅

Remaining risks:
- Legacy mixed todo shape is still supported (normalized at runtime) rather than migrated to one canonical schema.
- TypeScript strictness remains relaxed (`strict`/`noImplicitAny`), leaving some static-safety gaps.
- localStorage-only persistence has no cross-tab reconciliation/versioning.
