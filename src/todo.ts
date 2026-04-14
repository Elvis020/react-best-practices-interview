export type TodoId = string | number

export type Todo = {
  id?: TodoId
  _id?: TodoId
  identifier?: TodoId
  title?: string
  name?: string
  text?: string
  completed?: boolean | null
  done?: boolean | null
  isDone?: boolean | null
  createdAt?: string
}

export type Filter = "all" | "active" | "completed"

export function getTodoId(todo: Todo): TodoId | undefined {
  return todo.id ?? todo._id ?? todo.identifier
}

export function idsMatch(lhs: TodoId | undefined, rhs: TodoId): boolean {
  return lhs != null && String(lhs) === String(rhs)
}

export function getTodoText(todo: Todo): string {
  const candidate = todo.title ?? todo.name ?? todo.text ?? ""
  return typeof candidate === "string" ? candidate : ""
}

export function isTodoCompleted(todo: Todo): boolean {
  return Boolean(todo.completed || todo.done || todo.isDone)
}
