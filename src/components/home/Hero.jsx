import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiChevronDown } from 'react-icons/fi'
import SearchBar from './SearchBar'

export default function Hero() {
  const navigate = useNavigate()

  const scrollToNextSection = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-screen min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-midnight-950 text-white">
      {/* Real Travel Destination Background Image from Wikimedia Commons */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1920px-Moraine_Lake_17092005.jpg"
          alt="Scenic travel destination - Moraine Lake"
          className="h-full w-full object-cover object-center scale-105"
        />
        {/* Lighter, balanced gradient overlay so the travel background photo is clear and visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/60 via-midnight-950/35 to-midnight-950/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center w-full flex flex-col items-center justify-center my-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.15] max-w-3xl mx-auto drop-shadow-lg"
        >
          Plan your next trip without
          <span className="bg-sunset-gradient bg-clip-text text-transparent"> forty open tabs</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-white/80 max-w-xl mx-auto text-base sm:text-lg drop-shadow"
        >
          Weather, currency, local time, maps, and things to do — for any city or country on Earth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 w-full"
        >
          <SearchBar large />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 flex flex-wrap justify-center items-center gap-2 text-sm text-white/70"
        >
          <span className="text-xs uppercase tracking-wider text-white/50 mr-1">Popular:</span>
          {['Paris', 'Dubai', 'Tokyo', 'Hunza', 'Skardu', 'London'].map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => navigate(`/destination/${encodeURIComponent(city)}`)}
              className="px-3 py-1 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 hover:border-white/40 text-xs sm:text-sm text-white/80 hover:text-white transition-all duration-200 backdrop-blur-sm cursor-pointer"
            >
              {city}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <motion.button
        type="button"
        onClick={scrollToNextSection}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-label="Scroll down to explore"
        className="relative z-10 mb-6 flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors cursor-pointer group"
      >
        <span className="text-[11px] uppercase tracking-widest font-medium opacity-80 group-hover:opacity-100">Explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  )
}
