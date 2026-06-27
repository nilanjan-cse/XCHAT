import type { PersistedState } from '../types'
import { STORAGE_KEY } from '../utils/constants'

export const loadSavedState = (): PersistedState | null => {
  if (typeof window === 'undefined') return null

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as PersistedState
  } catch {
    return null
  }
}

export const saveState = (state: PersistedState) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
