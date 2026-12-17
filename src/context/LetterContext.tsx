import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { LetterData } from '../types/letter'
import type { SavedLetter } from '../utils/letterStorage'
import { defaultLetter } from '../data/defaultLetter'

import {
  saveLetter,
  loadLetter,
  getSavedLetters,
  deleteLetter,
  duplicateLetter,
  renameLetter,
  clearLetterStorage,
} from '../utils/letterStorage'

interface LetterContextType {
  letter: LetterData
  selectedTemplate: string
  currentLetterId: string | null
  currentLetterName: string
  savedLetters: SavedLetter[]
  setLetter: React.Dispatch<React.SetStateAction<LetterData>>
  setSelectedTemplate: React.Dispatch<React.SetStateAction<string>>
  saveCurrentLetter: (name?: string) => void
  loadSavedLetter: (id: string) => void
  createNewLetter: () => void
  deleteSavedLetter: (id: string) => void
  duplicateSavedLetter: (id: string, name: string) => void
  renameSavedLetter: (id: string, name: string) => void
  resetLetter: () => void
}

const LetterContext = createContext<LetterContextType | undefined>(undefined)

interface LetterProviderProps {
  children: ReactNode
}

function LetterProvider({
  children,
}: LetterProviderProps) {
  const [letter, setLetter] =
    useState<LetterData>(() => {
      const saved = getSavedLetters()[0]
      return saved ? saved.data : defaultLetter
    })

  const [selectedTemplate, setSelectedTemplate] =
    useState<string>(() => {
      const savedId = localStorage.getItem('letter-builder-template')
      return savedId ?? 'classic-professional'
    })

  const [currentLetterId, setCurrentLetterId] = useState<string | null>(null)
  const [currentLetterName, setCurrentLetterName] = useState<string>('')
  const [savedLetters, setSavedLetters] = useState<SavedLetter[]>(() => {
    return getSavedLetters()
  })

  useEffect(() => {
    setSavedLetters(getSavedLetters())
  }, [])

  useEffect(() => {
    if (currentLetterId) {
      const letterData = loadLetter(currentLetterId)
      if (letterData) {
        setLetter(letterData)
      }
    }
  }, [currentLetterId])

  const saveCurrentLetter = (name?: string) => {
    const id = currentLetterId || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const letterName = name || currentLetterName || 'Untitled Letter'
    saveLetter(id, letterName, letter)
    setCurrentLetterId(id)
    setCurrentLetterName(letterName)
    setSavedLetters(getSavedLetters())
  }

  const loadSavedLetter = (id: string) => {
    setCurrentLetterId(id)
    const saved = getSavedLetters().find((l) => l.id === id)
    if (saved) {
      setCurrentLetterName(saved.name)
      setLetter(saved.data)
      setSelectedTemplate(saved.data.letter.subject ? selectedTemplate : selectedTemplate)
    }
  }

  const createNewLetter = () => {
    setLetter(defaultLetter)
    setCurrentLetterId(null)
    setCurrentLetterName('')
    setSelectedTemplate('classic-professional')
    localStorage.removeItem('letter-builder-template')
    localStorage.removeItem('letter-builder-data')
  }

  const deleteSavedLetter = (id: string) => {
    deleteLetter(id)
    setSavedLetters(getSavedLetters())
    if (currentLetterId === id) {
      setLetter(defaultLetter)
      setCurrentLetterId(null)
      setCurrentLetterName('')
    }
  }

  const duplicateSavedLetter = (id: string, name: string) => {
    duplicateLetter(id, name)
    setSavedLetters(getSavedLetters())
  }

  const renameSavedLetter = (id: string, name: string) => {
    renameLetter(id, name)
    setSavedLetters(getSavedLetters())
    if (currentLetterId === id) {
      setCurrentLetterName(name)
    }
  }

  const resetLetter = () => {
    setLetter(defaultLetter)
    setCurrentLetterId(null)
    setCurrentLetterName('')
    clearLetterStorage()
  }

  return (
    <LetterContext.Provider
      value={{
        letter,
        selectedTemplate,
        currentLetterId,
        currentLetterName,
        savedLetters,
        setLetter,
        setSelectedTemplate,
        saveCurrentLetter,
        loadSavedLetter,
        createNewLetter,
        deleteSavedLetter,
        duplicateSavedLetter,
        renameSavedLetter,
        resetLetter,
      }}
    >
      {children}
    </LetterContext.Provider>
  )
}

export { LetterProvider }

export function useLetter() {
  const context = useContext(LetterContext)

  if (!context) {
    throw new Error(
      'useLetter must be used inside LetterProvider',
    )
  }

  return context
}
