# Architecture

## Project Type
React 18 SPA — TypeScript 5.6, Vite 6, no routing, no state-management library. Browser localStorage as persistence layer. (Intentionally buggy — interview exercise.)

## Directory Map
```
react-best-practices-interview/
├── src/
│   ├── main.tsx          # Entry point — seeds localStorage, mounts App
│   ├── App.tsx           # Root component — all state + CRUD logic
│   ├── globals.ts        # Module-level mutable state (parallel to React state)
│   ├── storage.ts        # localStorage read/write helpers
│   ├── index.css         # Global styles
│   └── components/
│       ├── AddTodo.tsx   # Uncontrolled form for adding new items
│       ├── TodoList.tsx  # Renders list, delegates to TodoItem
│       └── TodoItem.tsx  # Single item with edit/delete/toggle
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig*.json
```

## Module Overview
| Module/Package | Purpose |
|---|---|
| `src/main.tsx` | Bootstrap: seeds 6 malformed test todos into localStorage, mounts React root |
| `src/App.tsx` | Central component: owns `todos`, `filter`, `searchQuery` state; defines addTodo / deleteTodo / toggleTodo / updateTodo / getFilteredTodos |
| `src/globals.ts` | Module-level variables (`todos`, `idCounter`, `isLoading`, `currentFilter`) as a second, redundant state store; `syncTodos()` keeps it loosely in sync |
| `src/storage.ts` | `loadFromStorage` / `saveToStorage` / `deleteFromStorage` around `localStorage` with key `"todo-app-todos"` |
| `src/components/AddTodo.tsx` | Uncontrolled input via `useRef`; fires `onAdd` prop on submit |
| `src/components/TodoList.tsx` | Maps todos → `<TodoItem>`; imports `TodoItem` at the **bottom** of the file (post-usage) |
| `src/components/TodoItem.tsx` | Controlled edit mode via local `isEditing` state; normalises multi-field schema at render time |

## Data Flow
```
localStorage → loadFromStorage() → App.useState(todos)
                                         │
                          ┌──────────────┼─────────────────┐
                          ▼              ▼                  ▼
                     AddTodo        TodoList            filter/search
                    (onAdd)       → TodoItem          (getFilteredTodos)
                          │              │
                          └──────────────┘
                               App CRUD
                          (mutates + setState)
                               │
                          saveToStorage()
                          syncTodos()   ← keeps globals.ts in sync (partially)
```

## External Dependencies
| Name | Purpose |
|---|---|
| `react` ^18.3.1 | UI rendering, hooks |
| `react-dom` ^18.3.1 | DOM mounting |
| `vite` ^6.0.5 | Dev server and build tool |
| `typescript` ~5.6.2 | Static typing (largely bypassed with `any`) |
| `@vitejs/plugin-react` ^4.3.4 | Vite plugin for React JSX transform |
