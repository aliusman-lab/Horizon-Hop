import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import SectionTitle from '../common/SectionTitle'
import popularDestinations from '../../data/popularDestinations'

export default function PopularDestinations() {
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <SectionTitle
        eyebrow="Trending now"
        title="Popular destinations"
        subtitle="Jump straight into a full travel snapshot for these favorites."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {popularDestinations.map((dest, i) => (
          <motion.button
            key={dest.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            onClick={() => navigate(`/destination/${encodeURIComponent(dest.name)}`, { state: dest })}
            className="group relative aspect-[4/5] sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft text-left"
          >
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
              <p className="mt-1 text-[11px] sm:text-xs text-white/50 hidden sm:block">{dest.tagline}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
