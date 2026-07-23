import { useEffect, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiWifiOff, FiSearch } from 'react-icons/fi'
import DestinationHeader from '../components/destination/DestinationHeader'
import CurrentWeather from '../components/destination/CurrentWeather'
import Forecast from '../components/destination/Forecast'
import CountryInfo from '../components/destination/CountryInfo'
import MapView from '../components/destination/MapView'
import Gallery from '../components/destination/Gallery'
import Attractions from '../components/destination/Attractions'
import LocalTime from '../components/destination/LocalTime'
import { resolveDestination } from '../services/geoService'
import { getDestinationImages } from '../services/imageService'
import { useOnlineStatus } from '../hooks/useOnlineStatus'

export default function Destination() {
  const { query } = useParams()
  const location = useLocation()
  const isOnline = useOnlineStatus()

  const [destination, setDestination] = useState(location.state || null)
  const [heroImage, setHeroImage] = useState(location.state?.image || null)
  const [status, setStatus] = useState(location.state ? 'ready' : 'loading') // loading | ready | notfound | error

  useEffect(() => {
    // If we already got full coordinates via navigation state (e.g. from the
    // Popular Destinations grid), skip the geocoding round-trip entirely.
    if (location.state?.lat != null) return

    let cancelled = false
    setStatus('loading')
    resolveDestination(query)
      .then((result) => {
        if (cancelled) return
        if (!result) return setStatus('notfound')
        setDestination({ id: `${result.id}`, name: result.name, country: result.country, lat: result.lat, lon: result.lon, timezone: result.timezone })
        setStatus('ready')
      })
      .catch(() => !cancelled && setStatus('error'))

    return () => {
      cancelled = true
    }
  }, [query])

  useEffect(() => {
    if (!destination?.name || heroImage) return
    getDestinationImages(destination.name, 1)
      .then((imgs) => setHeroImage(imgs[0]?.regular))
      .catch(() => setHeroImage(null))
  }, [destination?.name])

  if (status === 'loading') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-2 border-coral-500 border-t-transparent animate-spin" />
      </div>
    )
  }

  if (status === 'notfound' || status === 'error') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gap-4">
        <div className="h-14 w-14 rounded-full bg-coral-500/10 text-coral-500 flex items-center justify-center">
          <FiSearch size={24} />
        </div>
        <h1 className="text-2xl font-display font-semibold">
          {status === 'notfound' ? `We couldn't find "${query}"` : 'Something went wrong'}
        </h1>
        <p className="text-midnight-900/60 dark:text-sand-100/60 max-w-md">
          {status === 'notfound'
            ? 'Try a different spelling, or search for the nearest major city.'
            : 'Please check your connection and try searching again.'}
        </p>
        <Link to="/" className="btn-primary mt-2">Back to search</Link>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      {!isOnline && (
        <div className="bg-gold-400 text-midnight-900 text-sm text-center py-2 flex items-center justify-center gap-2">
          <FiWifiOff size={14} /> You're offline — showing the last available data where possible.
        </div>
      )}

      <DestinationHeader destination={destination} heroImage={heroImage || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80'} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid gap-6 lg:grid-cols-2">
        <CurrentWeather lat={destination.lat} lon={destination.lon} />
        <LocalTime timezone={destination.timezone} />
        <Forecast lat={destination.lat} lon={destination.lon} />
        <CountryInfo country={destination.country} />
        <div className="lg:col-span-2">
          <MapView name={destination.name} country={destination.country} lat={destination.lat} lon={destination.lon} />
        </div>
        <div className="lg:col-span-2">
          <Gallery name={destination.name} />
        </div>
        <div className="lg:col-span-2">
          <Attractions name={destination.name} lat={destination.lat} lon={destination.lon} />
        </div>
      </div>
    </motion.div>
  )
}
