import { motion } from 'framer-motion'
import { FiHeart } from 'react-icons/fi'
import { useFavorites } from '../../context/FavoritesContext'

export default function FavoriteButton({ destination, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = destination && isFavorite(destination.id)

  if (!destination) return null

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => toggleFavorite(destination)}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Save to favorites'}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
        active
          ? 'bg-coral-500 text-white shadow-glow'
          : 'glass text-midnight-900 dark:text-sand-100 hover:bg-coral-500/10'
      } ${className}`}
    >
      <FiHeart className={active ? 'fill-white' : ''} size={16} />
      {active ? 'Saved' : 'Save destination'}
    </motion.button>
  )
}
