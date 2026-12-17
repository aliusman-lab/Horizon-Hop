import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../common/GlassCard'
import { CardSkeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getFiveDayForecast } from '../../services/weatherService'

const dayFmt = (dateStr) => new Date(dateStr).toLocaleDateString([], { weekday: 'short', day: 'numeric' })

export default function Forecast({ lat, lon }) {
  const [days, setDays] = useState([])
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (lat == null || lon == null) return
    setStatus('loading')
    getFiveDayForecast(lat, lon)
      .then((data) => {
        setDays(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [lat, lon, reloadKey])

  if (status === 'loading') return <CardSkeleton lines={3} />
  if (status === 'error') {
    return <ErrorState title="Forecast unavailable" message="The 5-day forecast couldn't be loaded." onRetry={() => setReloadKey((k) => k + 1)} />
  }

  return (
    <GlassCard delay={0.05}>
      <h3 className="text-lg font-semibold font-display mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {days.map((d, i) => (
          <motion.div
            key={d.date}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="rounded-xl bg-midnight-900/5 dark:bg-white/5 p-4 flex flex-col items-center text-center gap-1.5"
          >
            <span className="text-xs font-medium text-midnight-900/60 dark:text-sand-100/60">{dayFmt(d.date)}</span>
            <span className="text-2xl" aria-hidden>{d.icon.length <= 2 ? d.icon : '🌡️'}</span>
            <span className="text-sm">
              <strong>{d.max}°</strong> <span className="text-midnight-900/40 dark:text-sand-100/40">{d.min}°</span>
            </span>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
