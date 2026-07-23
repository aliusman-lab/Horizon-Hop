import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiTrash2, FiCompass } from 'react-icons/fi'
import { useFavorites } from '../context/FavoritesContext'
import SectionTitle from '../components/common/SectionTitle'

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 min-h-[70vh]"
    >
      <SectionTitle eyebrow="Your shortlist" title="Saved destinations" subtitle="Everything you've saved lives here, on this device." />

      {favorites.length === 0 ? (
        <div className="card p-12 flex flex-col items-center text-center gap-4">
          <div className="h-14 w-14 rounded-full bg-coral-500/10 text-coral-500 flex items-center justify-center">
            <FiHeart size={24} />
          </div>
          <h3 className="font-semibold text-lg">No favorites yet</h3>
          <p className="text-midnight-900/60 dark:text-sand-100/60 max-w-sm text-sm">
            Search for a destination and tap "Save destination" to build your travel shortlist.
          </p>
          <Link to="/" className="btn-primary mt-2">
            <FiCompass size={16} /> Start exploring
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence>
            {favorites.map((dest) => (
              <motion.div
                key={dest.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/5] sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft"
              >
                <Link to={`/destination/${encodeURIComponent(dest.name)}`} state={dest}>
                  <img
                    src={dest.image}
                    alt={dest.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="relative h-full flex flex-col justify-end p-4 sm:p-5 text-white">
                    <h3 className="font-display text-lg sm:text-xl font-semibold">{dest.name}</h3>
                    <p className="text-xs sm:text-sm text-white/70">{dest.country}</p>
                  </div>
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    removeFavorite(dest.id, dest.name)
                  }}
                  aria-label={`Remove ${dest.name} from favorites`}
                  className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-coral-500 transition-colors"
                >
                  <FiTrash2 size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
