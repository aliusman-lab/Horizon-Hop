import { motion } from 'framer-motion'
import { FiMapPin, FiShield, FiExternalLink } from 'react-icons/fi'
import FavoriteButton from './FavoriteButton'

export default function DestinationHeader({ destination, heroImage, cityData }) {
  if (!destination) return null
  const { name, country, id } = destination

  const displaySubtitle =
    cityData?.description ||
    (cityData?.extract ? `${cityData.extract.slice(0, 160)}...` : null) ||
    `Discover ${name}, a standout corner of ${country} — explore the weather, culture, map, and top sights below before you go.`

  return (
    <section className="relative h-[56vh] min-h-[420px] w-full overflow-hidden bg-midnight-950">
      {heroImage ? (
        <motion.img
          key={heroImage}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          src={heroImage}
          alt={`${name}, ${country}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-night-gradient animate-pulse" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-black/30" />

      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 sm:pb-14 text-white">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="flex items-center gap-1.5 text-white/80 text-sm">
              <FiMapPin size={14} className="text-coral-400" /> {country}
            </p>
            {cityData?.wikidataId && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-white/15 backdrop-blur-md text-white/90 font-medium">
                <FiShield size={11} className="text-emerald-400" /> Verified Destination
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-semibold tracking-tight">{name}</h1>
          <p className="mt-3 max-w-2xl text-white/80 text-sm sm:text-base leading-relaxed capitalize">
            {displaySubtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <FavoriteButton destination={{ id, name, country, image: heroImage, lat: destination.lat, lon: destination.lon }} />
            {cityData?.wikipediaUrl && (
              <a
                href={cityData.wikipediaUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary !py-2.5 !text-xs !bg-white/10 !text-white hover:!bg-white/20 backdrop-blur-md border border-white/20 flex items-center gap-1.5"
              >
                Wikipedia Overview <FiExternalLink size={13} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
