import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'
import FavoriteButton from './FavoriteButton'

/**
 * Descriptions are generated locally (not from a paid text API) so the header
 * never blocks on a network call. It reads naturally for any destination.
 */
function describe(name, country) {
  return `Discover ${name}, a standout corner of ${country} \u2014 explore the weather, culture, map, and top sights below before you go.`
}

export default function DestinationHeader({ destination, heroImage }) {
  if (!destination) return null
  const { name, country, id } = destination

  return (
    <section className="relative h-[52vh] min-h-[380px] w-full overflow-hidden">
      <motion.img
        key={heroImage}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        src={heroImage}
        alt={`${name}, ${country}`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/50 to-transparent" />

      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 sm:pb-14 text-white">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <p className="flex items-center gap-1.5 text-white/70 text-sm mb-2">
            <FiMapPin size={14} /> {country}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-semibold">{name}</h1>
          <p className="mt-3 max-w-xl text-white/70 text-sm sm:text-base">{describe(name, country)}</p>
          <div className="mt-6">
            <FavoriteButton destination={{ id, name, country, image: heroImage, lat: destination.lat, lon: destination.lon }} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
