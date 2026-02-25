const PREFIX = 'cvde_'

export function getFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(`${PREFIX}${key}`)
    return stored ? JSON.parse(stored) as T : fallback
  } catch {
    return fallback
  }
}

export function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(data))
}

export function removeFromStorage(key: string): void {
  localStorage.removeItem(`${PREFIX}${key}`)
}
