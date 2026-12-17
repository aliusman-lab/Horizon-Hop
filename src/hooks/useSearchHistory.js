import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

const STORAGE_KEY = 'horizonhop-search-history'
const MAX_ITEMS = 8

/** Tracks the last few destinations someone searched for, most recent first. */
export function useSearchHistory() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEY, [])

  const addToHistory = useCallback(
    (destination) => {
      setHistory((prev) => {
        const withoutDupe = prev.filter((d) => d.name.toLowerCase() !== destination.name.toLowerCase())
        return [destination, ...withoutDupe].slice(0, MAX_ITEMS)
      })
    },
    [setHistory]
  )

  const clearHistory = useCallback(() => setHistory([]), [setHistory])

  return { history, addToHistory, clearHistory }
}
