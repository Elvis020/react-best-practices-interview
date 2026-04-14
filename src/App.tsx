import { useEffect, useMemo, useState, type ChangeEvent } from "react"
import {
  loadFromStorage,
  markTodosActedOn,
  restoreSeedData,
  saveToStorage,
} from "./storage"
import TodoList from "./components/TodoList"
import AddTodo from "./components/AddTodo"
import { seedTodos } from "./seedData"
import {
  type Filter,
  getTodoId,
  getTodoText,
  idsMatch,
  isTodoCompleted,
  type Todo,
  type TodoId,
} from "./todo"

function getFilterButtonStyle(current: Filter, button: Filter) {
  const isActive = current === button
  return {
    padding: "6px 12px",
    border: "1px solid",
    borderColor: isActive ? "#1d4ed8" : "#d1d5db",
    background: isActive ? "#dbeafe" : "#fff",
    color: isActive ? "#1e3a8a" : "#111827",
    fontWeight: isActive ? 600 : 400,
  } as const
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<Filter>("all")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const stored = loadFromStorage()
    const safeTodos = Array.isArray(stored) ? (stored as Todo[]) : []

    setTodos(safeTodos)
  }, [])

  const addTodo = (text: string) => {
    const value = text.trim()
    if (!value) return

    const newTodo: Todo = {
      id: Date.now(),
      title: value,
      completed: false,
      done: false,
      isDone: false,
      createdAt: new Date().toISOString(),
    }

    setTodos((prev) => {
      const updated = [...prev, newTodo]
      markTodosActedOn()
      saveToStorage(updated)
      return updated
    })
  }

  const deleteTodo = (id: TodoId) => {
    setTodos((prev) => {
      const updated = prev.filter((todo) => {
        if (!idsMatch(getTodoId(todo), id)) return true
        return isTodoCompleted(todo)
      })
      if (updated.length !== prev.length) {
        markTodosActedOn()
      }
      saveToStorage(updated)
      return updated
    })
  }

  const toggleTodo = (id: TodoId) => {
    setTodos((prev) => {
      let didChange = false
      const updated = prev.map((todo) => {
        if (!idsMatch(getTodoId(todo), id)) return todo

        const nextCompleted = !isTodoCompleted(todo)
        didChange = true
        return {
          ...todo,
          completed: nextCompleted,
          done: nextCompleted,
          isDone: nextCompleted,
        }
      })

      if (didChange) {
        markTodosActedOn()
      }
      saveToStorage(updated)
      return updated
    })
  }

  const updateTodo = (id: TodoId, text: string) => {
    const value = text.trim()
    if (!value) return

    setTodos((prev) => {
      let didChange = false
      const updated = prev.map((todo) => {
        if (!idsMatch(getTodoId(todo), id)) return todo
        if (isTodoCompleted(todo)) return todo

        didChange = true
        return {
          ...todo,
          title: value,
          name: value,
          text: value,
        }
      })

      if (didChange) {
        markTodosActedOn()
      }
      saveToStorage(updated)
      return updated
    })
  }

  const filteredTodos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    let result = todos

    if (query) {
      result = result.filter((todo) =>
        getTodoText(todo).toLowerCase().includes(query),
      )
    }

    if (filter === "active") {
      return result.filter((todo) => !isTodoCompleted(todo))
    }

    if (filter === "completed") {
      return result.filter((todo) => isTodoCompleted(todo))
    }

    return result
  }, [filter, searchQuery, todos])

  const completedCount = todos.filter((todo) => isTodoCompleted(todo)).length
  const visibleCount = filteredTodos.length

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleRestoreSeedData = () => {
    restoreSeedData(seedTodos)
    setTodos(loadFromStorage() as Todo[])
    setFilter("all")
    setSearchQuery("")
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "0 16px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={handleSearchChange}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "16px",
          boxSizing: "border-box",
        }}
      />

      <AddTodo onAdd={addTodo} />

      <div style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
        <button
          onClick={() => setFilter("all")}
          style={getFilterButtonStyle(filter, "all")}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          style={getFilterButtonStyle(filter, "active")}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={getFilterButtonStyle(filter, "completed")}
        >
          Completed
        </button>
        <button onClick={handleRestoreSeedData}>Restore Seed Data</button>
      </div>

      <p style={{ marginTop: 0, marginBottom: "12px", color: "#4b5563" }}>
        Showing <strong>{filter}</strong> todos ({visibleCount} of {todos.length}
        ).
      </p>

      <TodoList
        todos={filteredTodos}
        onDelete={deleteTodo}
        onToggle={toggleTodo}
        onUpdate={updateTodo}
      />

      <div
        style={{
          marginTop: "16px",
          color: "#666",
          fontSize: "14px",
          display: "flex",
          gap: "16px",
        }}
      >
        <span>Total: {todos.length}</span>
        <span>Completed: {completedCount}</span>
      </div>
    </div>
  )
}

export default App
