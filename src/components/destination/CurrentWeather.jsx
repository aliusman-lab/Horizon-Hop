import { useEffect, useState } from 'react'
import { FiDroplet, FiWind, FiSunrise, FiSunset } from 'react-icons/fi'
import GlassCard from '../common/GlassCard'
import { CardSkeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getCurrentWeather } from '../../services/weatherService'

const timeFmt = (d) => d?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) ?? '--'

export default function CurrentWeather({ lat, lon }) {
  const [weather, setWeather] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (lat == null || lon == null) return
    setStatus('loading')
    getCurrentWeather(lat, lon)
      .then((data) => {
        setWeather(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [lat, lon, reloadKey])

  if (status === 'loading') return <CardSkeleton lines={4} />
  if (status === 'error') {
    return <ErrorState title="Weather unavailable" message="We couldn't reach the weather service. Check your connection and try again." onRetry={() => setReloadKey((k) => k + 1)} />
  }

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold font-display mb-3">Current Weather</h3>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-5xl font-display font-semibold leading-none">{weather.temp}°C</p>
          <p className="mt-2 text-midnight-900/60 dark:text-sand-100/60 capitalize">{weather.description}</p>
          <p className="text-xs text-midnight-900/40 dark:text-sand-100/40">Feels like {weather.feelsLike}°C</p>
        </div>
        <div className="text-6xl" aria-hidden>{weather.icon.length <= 2 ? weather.icon : '🌡️'}</div>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <Stat icon={<FiDroplet />} label="Humidity" value={`${weather.humidity}%`} />
        <Stat icon={<FiWind />} label="Wind" value={`${weather.windSpeed} km/h`} />
        <Stat icon={<FiSunrise />} label="Sunrise" value={timeFmt(weather.sunrise)} />
        <Stat icon={<FiSunset />} label="Sunset" value={timeFmt(weather.sunset)} />
      </div>
    </GlassCard>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-xl bg-midnight-900/5 dark:bg-white/5 p-3 flex flex-col gap-1">
      <span className="text-coral-500">{icon}</span>
      <span className="text-midnight-900/50 dark:text-sand-100/50 text-xs">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
