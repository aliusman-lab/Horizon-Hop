import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const FavoritesContext = createContext(null)
const STORAGE_KEY = 'horizonhop-favorites'
const LEGACY_STORAGE_KEY = 'voyageai-favorites'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (id) => favorites.some((f) => f.id === id)

  const addFavorite = (destination) => {
    setFavorites((prev) => (prev.some((f) => f.id === destination.id) ? prev : [...prev, destination]))
    toast.success(`${destination.name} saved to favorites`)
  }

  const removeFavorite = (id, name) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id))
    toast(`${name ? name + ' removed' : 'Removed'} from favorites`, { icon: '🗑️' })
  }

  const toggleFavorite = (destination) => {
    isFavorite(destination.id) ? removeFavorite(destination.id, destination.name) : addFavorite(destination)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within a FavoritesProvider')
  return ctx
}
