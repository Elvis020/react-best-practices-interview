import { describe, expect, it, beforeEach } from "vitest"
import {
  ensureSeedData,
  loadFromStorage,
  markTodosActedOn,
  restoreSeedData,
  STORAGE_KEY,
} from "../storage"

const USER_ACTION_KEY = "todo-app-user-acted"

describe("storage helpers", () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(USER_ACTION_KEY)
  })

  it("returns an empty array when localStorage contains invalid JSON", () => {
    localStorage.setItem(STORAGE_KEY, "{invalid")

    expect(loadFromStorage()).toEqual([])
  })

  it("reseeds storage when stored payload is not an array", () => {
    const seedData = [{ id: 1, title: "Seed todo" }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ bad: true }))

    ensureSeedData(seedData)

    expect(loadFromStorage()).toEqual(seedData)
  })

  it("reseeds an empty array only when no user action has been recorded", () => {
    const seedData = [{ id: 1, title: "Seed todo" }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))

    ensureSeedData(seedData)

    expect(loadFromStorage()).toEqual(seedData)
  })

  it("keeps empty storage when user has acted on todos", () => {
    const seedData = [{ id: 1, title: "Seed todo" }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
    markTodosActedOn()

    ensureSeedData(seedData)

    expect(loadFromStorage()).toEqual([])
  })

  it("restores seed data and clears user action flag", () => {
    const seedData = [{ id: 1, title: "Seed todo" }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
    markTodosActedOn()

    restoreSeedData(seedData)

    expect(loadFromStorage()).toEqual(seedData)
    expect(localStorage.getItem(USER_ACTION_KEY)).toBeNull()
  })
})
