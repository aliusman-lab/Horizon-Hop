import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../common/GlassCard'
import { Skeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getAttractions } from '../../services/attractionService'

export default function Attractions({ name, lat, lon }) {
  const [places, setPlaces] = useState([])
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!name || lat == null || lon == null) return
    setStatus('loading')
    getAttractions(name, lat, lon)
      .then((data) => {
        setPlaces(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [name, lat, lon, reloadKey])

  return (
    <GlassCard delay={0.25}>
      <h3 className="text-lg font-semibold font-display mb-4">Tourist Attractions</h3>

      {status === 'loading' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-20 w-20 shrink-0 !rounded-xl" />
              <div className="flex-1 space-y-2 pt-1">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <ErrorState title="Attractions unavailable" message="We couldn't load places to visit right now." onRetry={() => setReloadKey((k) => k + 1)} />
      )}

      {status === 'ready' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {places.map((place, i) => (
            <motion.div
              key={place.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex gap-3 rounded-xl bg-midnight-900/5 dark:bg-white/5 p-3"
            >
              <div className="h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-midnight-900/10">
                {place.image ? (
                  <img src={place.image} alt={place.name} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-2xl">🗺️</div>
                )}
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-sm truncate">{place.name}</h4>
                <p className="text-xs text-midnight-900/60 dark:text-sand-100/60 mt-1 line-clamp-3">{place.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </GlassCard>
  )
}
