import { useEffect, useState, type ChangeEvent } from "react"
import { getTodoId, getTodoText, isTodoCompleted, type Todo, type TodoId } from "../todo"

type TodoItemProps = {
  todo: Todo
  onDelete: (id: TodoId) => void
  onToggle: (id: TodoId) => void
  onUpdate: (id: TodoId, text: string) => void
}

export default function TodoItem({
  todo,
  onDelete,
  onToggle,
  onUpdate,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const todoId = getTodoId(todo)
  const displayText = getTodoText(todo).trim() || "(Untitled todo)"
  const isCompleted = isTodoCompleted(todo)
  const [editText, setEditText] = useState(displayText)

  useEffect(() => {
    if (!isEditing) {
      setEditText(displayText)
    }
  }, [displayText, isEditing])

  const handleSave = () => {
    const next = editText.trim()
    if (todoId == null || !next || isCompleted) return

    onUpdate(todoId, next)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(displayText)
    setIsEditing(false)
  }

  const handleEditChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditText(e.target.value)
  }

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 0",
        borderBottom: "1px solid #eee",
        listStyle: "none",
        textDecoration: isCompleted ? "line-through" : "none",
        opacity: isCompleted ? 0.5 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={!!isCompleted}
        onChange={() => {
          if (todoId != null) onToggle(todoId)
        }}
        disabled={todoId == null}
      />

      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={handleEditChange}
            style={{ flex: 1, padding: "4px" }}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{ flex: 1 }}>{displayText}</span>
          <button
            onClick={() => {
              setEditText(displayText)
              setIsEditing(true)
            }}
            disabled={todoId == null || isCompleted}
          >
            Edit
          </button>
          <button
            onClick={() => {
              if (todoId != null) onDelete(todoId)
            }}
            disabled={todoId == null || isCompleted}
          >
            Delete
          </button>
        </>
      )}
    </li>
  )
}
