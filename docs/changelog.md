# Changelog

## 2026-04-14 — Initial index
- First scan of codebase
- Generated architecture.md, implementation.md, patterns.md, decisions.md, changelog.md
- Project: React 18 + TypeScript + Vite Todo SPA (interview exercise — intentionally buggy)
- Source files scanned: 8 (main.tsx, App.tsx, globals.ts, storage.ts, components/AddTodo.tsx, TodoList.tsx, TodoItem.tsx, index.css)

### Risk signals noted
- **No test coverage** — zero test files found; entire CRUD surface is untested
- **Inverted delete logic** — `deleteTodo` in App.tsx keeps matching items instead of removing them (runtime bug)
- **State mutation** — `todos.push()` and direct property assignment mutate React state before `setState` call
- **Null crash risk** — `loadFromStorage()` will throw if localStorage key is absent (returns `JSON.parse(null)`)
- **Weak test coverage** — all functions marked `— no test found` in implementation.md
