import { useRef, type FormEvent } from "react"

type AddTodoProps = {
  onAdd: (text: string) => void
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const value = inputRef.current?.value.trim() ?? ""
    if (!value) return

    onAdd(value)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: "8px", marginBottom: "16px" }}
    >
      <input
        ref={inputRef}
        type="text"
        placeholder="What needs to be done?"
        style={{ flex: 1, padding: "8px" }}
      />
      <button type="submit">Add</button>
    </form>
  )
}
