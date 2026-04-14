export const STORAGE_KEY = "todo-app-todos"
const USER_ACTION_KEY = "todo-app-user-acted"

type StoredList = unknown[]

function readRawStorageValue(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function parseStoredList(raw: string): StoredList {
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function loadFromStorage(): StoredList {
  const raw = readRawStorageValue()
  if (!raw) return []
  return parseStoredList(raw)
}

export function saveToStorage(data: unknown): void {
  const safeData: StoredList = Array.isArray(data) ? data : []

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeData))
  } catch {
    // Keep app usable even if storage is unavailable/quota-limited.
  }
}

export function markTodosActedOn(): void {
  try {
    localStorage.setItem(USER_ACTION_KEY, "true")
  } catch {
    // No-op if storage is unavailable.
  }
}

function hasUserActedOnTodos(): boolean {
  try {
    return localStorage.getItem(USER_ACTION_KEY) === "true"
  } catch {
    return false
  }
}

function clearUserActionFlag(): void {
  try {
    localStorage.removeItem(USER_ACTION_KEY)
  } catch {
    // No-op if storage is unavailable.
  }
}

export function ensureSeedData(seedData: StoredList): void {
  const raw = readRawStorageValue()
  if (raw === null) {
    saveToStorage(seedData)
    clearUserActionFlag()
    return
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    saveToStorage(seedData)
    clearUserActionFlag()
    return
  }

  if (!Array.isArray(parsed)) {
    saveToStorage(seedData)
    clearUserActionFlag()
    return
  }

  if (parsed.length === 0 && !hasUserActedOnTodos()) {
    saveToStorage(seedData)
  }
}

export function restoreSeedData(seedData: StoredList): void {
  saveToStorage(seedData)
  clearUserActionFlag()
}

export function deleteFromStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // No-op on storage failures to avoid runtime crashes.
  }
}
