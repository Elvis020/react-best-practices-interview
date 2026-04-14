# Architectural Decisions

> ADR entries explain WHY — not what was built, but why it was built that way.
> This codebase is an intentionally messy interview exercise. Most "decisions" below are bugs to fix, not choices to preserve.

---

## Heterogeneous Todo Schema (Intentional Bug)
**Date:** 2026-04-14
**Why:** Interview exercise — tests whether a candidate can identify and normalise inconsistent data shapes at a system boundary.
**Why (inferred):** — not determinable from git history (only 2 commits, no signal words)
**Tradeoffs:** Every consumer must defensively access all three field variants; any normalization fix must handle the seed data in `main.tsx` and persisted localStorage.
**Alternatives considered:** Single canonical `Todo` type with required fields; normalization at the `loadFromStorage` boundary.

---

## Module-Level State in `globals.ts` (Anti-pattern)
**Date:** 2026-04-14
**Why:** Likely introduced to explore a non-React global state approach; never integrated properly — `idCounter` never increments, `isLoading`/`currentFilter` are unused.
**Why (inferred):** — not determinable from git history
**Tradeoffs:** Creates a second source of truth that diverges from React state on every mutation; footer renders stale `globalTodos.length`.
**Alternatives considered:** Remove `globals.ts` entirely; or replace with `useContext`/`useReducer` / Zustand if global state is genuinely needed.

---

## No Test Runner Configured
**Date:** 2026-04-14
**Why:** Interview exercise — adding tests is part of the candidate's task.
**Why (inferred):** — not determinable from git history
**Tradeoffs:** Zero confidence in regressions; README explicitly asks candidates to add tests.
**Alternatives considered:** Vitest + React Testing Library (natural fit given Vite setup).

---

## Vite + React (No Next.js / No Router)
**Date:** 2026-04-14
**Why:** Simplest SPA setup for a small interview exercise; no SSR or routing needed.
**Why (inferred):** Commit `5d1977f "feat: initialize React Todo app with TypeScript and Vite"` — init commit chose Vite scaffold directly.
**Tradeoffs:** No file-based routing, no SSR; fine for scope.
**Alternatives considered:** Create React App (deprecated), Next.js (overkill for single-page exercise).

---

Populate from:
- `// ADR`, `// NOTE:`, `// DECISION:` comments in code
- Architectural README sections
- Obvious structural choices (e.g., monorepo, absence of ORM)
