import { motion } from 'framer-motion'
import SearchBar from './SearchBar'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-night-gradient text-white">
      {/* Ambient glow shapes */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-coral-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-ocean-500/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow !text-gold-300 mb-4"
        >
          One search. Every travel detail.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] max-w-3xl mx-auto"
        >
          Plan your next trip without
          <span className="bg-sunset-gradient bg-clip-text text-transparent"> forty open tabs</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-white/60 max-w-xl mx-auto text-base sm:text-lg"
        >
          Weather, currency, local time, maps, and things to do — for any city or country on Earth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <SearchBar large />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-white/50"
        >
          {['Paris', 'Dubai', 'Tokyo', 'Hunza', 'Skardu', 'London'].map((city) => (
            <span key={city} className="px-3 py-1 rounded-full border border-white/15">
              {city}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
