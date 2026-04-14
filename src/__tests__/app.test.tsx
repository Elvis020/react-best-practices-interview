import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it } from "vitest"
import App from "../App"
import { STORAGE_KEY } from "../storage"

const initialTodos = [
  { id: 1, title: "Buy groceries", completed: false },
  { _id: "2", name: "Walk the dog", done: true },
  { id: 3, text: "Read a book", completed: false },
]

describe("App MVP flows", () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTodos))
  })

  it("supports add, toggle, edit, and delete flows", async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText("Buy groceries")).toBeInTheDocument()
    expect(screen.getByText("Walk the dog")).toBeInTheDocument()

    await user.type(
      screen.getByPlaceholderText("What needs to be done?"),
      "Read docs",
    )
    await user.click(screen.getByRole("button", { name: "Add" }))

    expect(screen.getByText("Read docs")).toBeInTheDocument()
    expect(screen.getByText("Total: 4")).toBeInTheDocument()

    const groceriesItem = screen.getByText("Buy groceries").closest("li")
    expect(groceriesItem).not.toBeNull()
    if (!groceriesItem) return
    await user.click(
      within(groceriesItem).getByRole("button", { name: "Edit" }),
    )
    const editInput = screen.getByDisplayValue("Buy groceries")
    await user.clear(editInput)
    await user.type(editInput, "Buy fruit")
    await user.click(screen.getByRole("button", { name: "Save" }))

    expect(screen.getByText("Buy fruit")).toBeInTheDocument()

    const readDocsItem = screen.getByText("Read docs").closest("li")
    expect(readDocsItem).not.toBeNull()
    if (!readDocsItem) return

    await user.click(within(readDocsItem).getByRole("button", { name: "Delete" }))
    expect(screen.queryByText("Read docs")).not.toBeInTheDocument()
    expect(screen.getByText("Total: 3")).toBeInTheDocument()

    const updatedItem = screen.getByText("Buy fruit").closest("li")
    expect(updatedItem).not.toBeNull()
    if (!updatedItem) return

    await user.click(within(updatedItem).getByRole("checkbox"))
    expect(within(updatedItem).getByRole("checkbox")).toBeChecked()

    await user.click(screen.getByRole("button", { name: "Completed" }))
    expect(screen.queryByText("Buy groceries")).not.toBeInTheDocument()
    expect(screen.getByText("Walk the dog")).toBeInTheDocument()
    expect(screen.getByText("Buy fruit")).toBeInTheDocument()

    const storedRaw = localStorage.getItem(STORAGE_KEY)
    expect(storedRaw).not.toBeNull()

    const storedTodos = JSON.parse(storedRaw || "[]") as Array<{
      title?: string
      name?: string
      text?: string
    }>
    const matchingTodo = storedTodos.find(
      (todo) =>
        (todo.title ?? todo.name ?? todo.text ?? "") === "Read docs",
    )

    expect(matchingTodo).toBeUndefined()
  })

  it("searches across legacy text shapes", async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText("Search todos..."), "book")

    expect(screen.getByText("Read a book")).toBeInTheDocument()
    expect(screen.queryByText("Buy groceries")).not.toBeInTheDocument()
  })

  it("prevents edit/delete for completed todos and shows active filter state", async () => {
    const user = userEvent.setup()
    render(<App />)

    const completedItem = screen.getByText("Walk the dog").closest("li")
    expect(completedItem).not.toBeNull()
    if (!completedItem) return

    const editButton = within(completedItem).getByRole("button", { name: "Edit" })
    const deleteButton = within(completedItem).getByRole("button", {
      name: "Delete",
    })

    expect(editButton).toBeDisabled()
    expect(deleteButton).toBeDisabled()

    await user.click(screen.getByRole("button", { name: "Active" }))

    expect(screen.getByText(/Showing/i)).toHaveTextContent(
      "Showing active todos (2 of 3).",
    )
    expect(screen.queryByText("Walk the dog")).not.toBeInTheDocument()
    expect(screen.getByText("Buy groceries")).toBeInTheDocument()
  })

  it("restores full seeded data on demand", async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText("Total: 3")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Restore Seed Data" }))

    expect(screen.getByText("Total: 6")).toBeInTheDocument()
    expect(screen.getByText("Fix the bug")).toBeInTheDocument()
    expect(screen.getByText("Call mom")).toBeInTheDocument()
  })
})
