import TodoItem from "./TodoItem"
import { getTodoId, getTodoText, type Todo, type TodoId } from "../todo"

type TodoListProps = {
  todos: Todo[]
  onDelete: (id: TodoId) => void
  onToggle: (id: TodoId) => void
  onUpdate: (id: TodoId, text: string) => void
}

export default function TodoList({
  todos,
  onDelete,
  onToggle,
  onUpdate,
}: TodoListProps) {
  if (todos.length === 0) {
    return <p style={{ color: "#999" }}>No todos match your current view.</p>
  }

  return (
    <ul style={{ padding: 0, margin: 0 }}>
      {todos.map((todo, index) => (
        <TodoItem
          key={String(getTodoId(todo) ?? `${getTodoText(todo)}-${index}`)}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
