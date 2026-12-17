import type { LetterData } from '../types/letter'

const LETTER_STORAGE_KEY = 'letter-builder-data'
const LETTER_TEMPLATE_KEY = 'letter-builder-template'
const LETTER_LIST_KEY = 'letter-builder-list'

export interface SavedLetter {
  id: string
  name: string
  data: LetterData
  updatedAt: string
}

export function saveLetter(id: string, name: string, data: LetterData) {
  try {
    const letters = getSavedLetters()
    const existingIndex = letters.findIndex((l) => l.id === id)
    const now = new Date().toISOString()

    if (existingIndex >= 0) {
      letters[existingIndex] = {
        id,
        name,
        data,
        updatedAt: now,
      }
    } else {
      letters.unshift({
        id,
        name,
        data,
        updatedAt: now,
      })
    }

    localStorage.setItem(LETTER_LIST_KEY, JSON.stringify(letters))
    localStorage.setItem(LETTER_STORAGE_KEY, JSON.stringify(data))
    localStorage.setItem(LETTER_TEMPLATE_KEY, id)
  } catch (error) {
    console.error('Failed to save letter:', error)
  }
}

export function loadLetter(id: string): LetterData | null {
  try {
    const letters = getSavedLetters()
    const saved = letters.find((l) => l.id === id)
    if (saved) {
      return saved.data
    }
    return null
  } catch (error) {
    console.error('Failed to load letter:', error)
    return null
  }
}

export function getSavedLetters(): SavedLetter[] {
  try {
    const stored = localStorage.getItem(LETTER_LIST_KEY)
    if (!stored) {
      return []
    }
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error('Failed to get saved letters:', error)
    return []
  }
}

export function deleteLetter(id: string) {
  try {
    const letters = getSavedLetters().filter((l) => l.id !== id)
    localStorage.setItem(LETTER_LIST_KEY, JSON.stringify(letters))

    const templateKey = localStorage.getItem(LETTER_TEMPLATE_KEY)
    if (templateKey === id) {
      localStorage.removeItem(LETTER_TEMPLATE_KEY)
      localStorage.removeItem(LETTER_STORAGE_KEY)
    }
  } catch (error) {
    console.error('Failed to delete letter:', error)
  }
}

export function duplicateLetter(id: string, newName: string) {
  try {
    const letters = getSavedLetters()
    const existing = letters.find((l) => l.id === id)
    if (!existing) {
      return
    }

    const newId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const now = new Date().toISOString()

    const newLetter: SavedLetter = {
      id: newId,
      name: newName,
      data: { ...existing.data },
      updatedAt: now,
    }

    letters.unshift(newLetter)
    localStorage.setItem(LETTER_LIST_KEY, JSON.stringify(letters))
  } catch (error) {
    console.error('Failed to duplicate letter:', error)
  }
}

export function renameLetter(id: string, newName: string) {
  try {
    const letters = getSavedLetters()
    const letter = letters.find((l) => l.id === id)
    if (letter) {
      letter.name = newName
      letter.updatedAt = new Date().toISOString()
      localStorage.setItem(LETTER_LIST_KEY, JSON.stringify(letters))
    }
  } catch (error) {
    console.error('Failed to rename letter:', error)
  }
}

export function clearLetterStorage() {
  try {
    localStorage.removeItem(LETTER_STORAGE_KEY)
    localStorage.removeItem(LETTER_TEMPLATE_KEY)
    localStorage.removeItem(LETTER_LIST_KEY)
  } catch (error) {
    console.error('Failed to clear letter storage:', error)
  }
}
