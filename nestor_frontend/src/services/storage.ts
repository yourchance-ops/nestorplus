/**
 * Safe localStorage wrappers. Writes throw StorageUnavailableError
 * (quota exceeded / storage blocked) so callers can show a clear message.
 */
export class StorageUnavailableError extends Error {
  constructor() {
    super('localStorage is unavailable (quota exceeded or access blocked)')
    this.name = 'StorageUnavailableError'
  }
}

export function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch (error) {
    console.error('Failed to read from localStorage:', error)
    return null
  }
}

export function storageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch (error) {
    console.error('Failed to write to localStorage:', error)
    throw new StorageUnavailableError()
  }
}

export function storageRemove(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to remove from localStorage:', error)
  }
}
