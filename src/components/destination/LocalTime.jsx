import { useEffect, useState } from 'react'
import { FiClock } from 'react-icons/fi'
import GlassCard from '../common/GlassCard'
import { CardSkeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getLocalTime } from '../../services/timeService'

export default function LocalTime({ timezone }) {
  const [time, setTime] = useState(null)
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    setStatus('loading')
    getLocalTime(timezone)
      .then((data) => {
        setTime(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [timezone, reloadKey])

  // Keep the clock ticking client-side once we have a base time.
  useEffect(() => {
    if (!time) return
    const interval = setInterval(() => {
      setTime((prev) => (prev ? { ...prev, datetime: new Date(prev.datetime.getTime() + 1000) } : prev))
    }, 1000)
    return () => clearInterval(interval)
  }, [time?.source])

  if (status === 'loading') return <CardSkeleton lines={2} />
  if (status === 'error') {
    return <ErrorState title="Local time unavailable" onRetry={() => setReloadKey((k) => k + 1)} />
  }

  return (
    <GlassCard delay={0.3} className="flex items-center gap-4">
      <div className="h-12 w-12 rounded-xl bg-sunset-gradient flex items-center justify-center text-white shrink-0">
        <FiClock size={20} />
      </div>
      <div>
        <h3 className="text-sm font-semibold font-display mb-0.5 text-midnight-900/80 dark:text-sand-100/80">Local Time</h3>
        <p className="text-2xl font-display font-semibold leading-tight">
          {time.datetime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </p>
        <p className="text-xs text-midnight-900/50 dark:text-sand-100/50">
          {time.datetime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })} · {time.timezone} {time.utcOffset}
        </p>
      </div>
    </GlassCard>
  )
}
