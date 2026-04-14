# Implementation

## Entry Points
- `src/main.tsx` — bootstraps the app; seeds localStorage with 6 intentionally malformed todo objects (mixed field names, types) if the key is absent; renders `<App>` in `StrictMode`
- `index.html` — Vite HTML entry, mounts `#root`

## Per-Module Breakdown

### App (`src/App.tsx`)
- **Entry point:** `src/App.tsx`
- **Key functions:**
  - `addTodo(text)` — mutates `todos` array in-place with `push()` before `setState` (state mutation bug); new items use `_id`/`name`/`done` shape
  - `deleteTodo(id)` — **BUG: logic is inverted** — filters *for* matching id instead of *against* it (items should be removed but are kept)
  - `toggleTodo(id)` — mutates found todo directly; toggles all three completion flags simultaneously (`completed`, `done`, `isDone`) even though only one may be present
  - `updateTodo(id, text)` — sets all three text fields (`title`, `name`, `text`) on the found todo
  - `getFilteredTodos()` — inline computation called directly in JSX (no `useMemo`); search only checks `title` and `name`, not `text`
- **Initialization:** On mount `useEffect`, calls `loadFromStorage()` → `setTodos` → `syncTodos`
- **Non-obvious issues:**
  - `editingId` and `todoCount` are module-level `let` variables in App.tsx, not React state — they do not trigger re-renders
  - `STORAGE_KEY` is duplicated (also defined in `storage.ts`)
  - Renders `globalTodos.length` from `globals.ts` and `idCounter` in the footer — `idCounter` never increments (`incrementCounter()` is exported but never called)

### globals (`src/globals.ts`)
- **Key exports:** `todos`, `isLoading`, `currentFilter`, `idCounter`, `syncTodos()`, `incrementCounter()`
- **Non-obvious issues:** Parallel state store that diverges from React state on every render. `isLoading` and `currentFilter` are exported but never used. `idCounter` starts at `100` but is never incremented by the app.

### storage (`src/storage.ts`)
- **Key functions:**
  - `loadFromStorage()` — returns `JSON.parse(raw as any)`; **crashes if localStorage key is absent** (returns `JSON.parse(null)` → `null`, passed to `setTodos`)
  - `saveToStorage(data)` — serialises and writes
  - `deleteFromStorage(key)` — ignores `key` parameter; always removes `"todo-app-todos"`

### AddTodo (`src/components/AddTodo.tsx`)
- **Pattern:** Uncontrolled input via `useRef`; no validation (empty string can be added)
- **Props:** `{ onAdd: any }` — no prop types

### TodoList (`src/components/TodoList.tsx`)
- **Non-obvious:** Imports `TodoItem` at the **bottom** of the file after JSX usage; works only because Vite/bundler hoists ESM imports
- **Bug:** Uses `key={index}` instead of a stable todo id — causes reconciliation issues on reorder/delete

### TodoItem (`src/components/TodoItem.tsx`)
- **Pattern:** Local `isEditing` state; normalises field access at render with `||` chains (`todo.title || todo.name || todo.text`)
- **Bug:** `editText` initial state is computed once on mount — won't update if `todo` prop changes while not editing

## Configuration
| Variable / Property | Default | Purpose |
|---|---|---|
| `STORAGE_KEY` | `"todo-app-todos"` | localStorage key (duplicated in `main.tsx` and `storage.ts`) |
| `idCounter` | `100` | Intended as ID generator starting point; never incremented |

## Test Coverage
> Claude-inferred — not a coverage report. No test files found in the project.

| Module / Function | Test File |
|---|---|
| `App` / `addTodo` | — no test found |
| `App` / `deleteTodo` | — no test found |
| `App` / `toggleTodo` | — no test found |
| `App` / `updateTodo` | — no test found |
| `storage` / `loadFromStorage` | — no test found |
| `storage` / `saveToStorage` | — no test found |
| `TodoItem` | — no test found |
| `AddTodo` | — no test found |
