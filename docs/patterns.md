# Patterns

## Naming Conventions
- **Files:** PascalCase for components (`AddTodo.tsx`, `TodoItem.tsx`), camelCase for utilities (`storage.ts`, `globals.ts`)
- **Components:** PascalCase (`TodoItem`, `TodoList`, `AddTodo`)
- **Functions:** camelCase (`addTodo`, `deleteTodo`, `loadFromStorage`)
- **Variables:** camelCase; no consistent convention for todo field names (intentionally inconsistent — `id`/`_id`/`identifier`, `title`/`name`/`text`, `completed`/`done`/`isDone`)

## Folder Conventions
- `src/components/` — presentational/dumb components receiving callbacks via props
- `src/` root — app-level logic (`App.tsx`), global module state (`globals.ts`), storage abstraction (`storage.ts`)

## Recurring Code Patterns
- **State reads (schema heterogeneity):** Every access to a todo field uses an `||` chain: `todo.id || todo._id || todo.identifier`. This is the dominant defensive pattern — it masks the normalization problem rather than fixing it.
- **State updates:** Mutate existing array/object then call `setTodos([...todos])` with a shallow spread — state mutation precedes the setState call, bypassing immutability.
- **Async:** No async operations; all storage calls are synchronous `localStorage` APIs.
- **Dependency injection:** None — components receive callbacks as untyped `any` props.
- **Validation:** None at any boundary (storage input, form submission, seed data).
- **Error handling:** None — `JSON.parse(null)` and null-object access will throw at runtime.

## Testing Conventions
- **Test file location:** None exist — no test runner configured.
- **Test naming:** N/A
- **Test helpers:** N/A

## Anti-Patterns Observed
- **`any` everywhere:** All props, state, refs, and function parameters are typed `any` — TypeScript provides no safety.
- **Dual state stores:** React `useState` + module-level `globals.ts` carry the same data, diverging on every render.
- **State mutation before setState:** `todos.push()` and direct object property assignment mutate state before signalling React.
- **`key={index}` on list:** `TodoList` uses array index as React key — breaks reconciliation on delete/reorder.
- **Import after usage:** `TodoItem` is imported at the bottom of `TodoList.tsx` (post JSX reference).
- **Inverted delete logic:** `deleteTodo` keeps matching todos instead of removing them.
- **Dead module exports:** `isLoading`, `currentFilter`, `incrementCounter` in `globals.ts` are exported but never used by the app.
- **Inline styles:** All styling is via inline `style={{}}` objects — recreated on every render, no design system.
