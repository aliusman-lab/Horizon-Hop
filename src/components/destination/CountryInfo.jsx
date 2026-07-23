import { useEffect, useState } from 'react'
import GlassCard from '../common/GlassCard'
import { CardSkeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getCountryInfo } from '../../services/countryService'

export default function CountryInfo({ country }) {
  const [info, setInfo] = useState(null)
  const [status, setStatus] = useState('loading')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!country) return
    setStatus('loading')
    getCountryInfo(country)
      .then((data) => {
        if (!data) return setStatus('error')
        setInfo(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [country, reloadKey])

  if (status === 'loading') return <CardSkeleton lines={5} />
  if (status === 'error') {
    return <ErrorState title="Country details unavailable" message="We couldn't load information for this country." onRetry={() => setReloadKey((k) => k + 1)} />
  }

  const rows = [
    ['Capital', info.capital],
    ['Population', info.population?.toLocaleString()],
    ['Region', [info.region, info.subregion].filter(Boolean).join(' \u00b7 ')],
    ['Currency', info.currencies.join(', ') || 'N/A'],
    ['Languages', info.languages.join(', ') || 'N/A'],
    ['Time zone', info.timezones[0] || 'N/A'],
  ]

  return (
    <GlassCard delay={0.1}>
      <div className="flex items-center gap-3 mb-5">
        {info.flag && <img src={info.flag} alt={`Flag of ${info.commonName}`} className="h-9 w-14 object-cover rounded-md shadow-soft" />}
        <div>
          <p className="eyebrow">Country</p>
          <h3 className="font-semibold">{info.officialName}</h3>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-y-4 gap-x-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-midnight-900/50 dark:text-sand-100/50 text-xs mb-0.5">{label}</dt>
            <dd className="font-medium">{value || 'N/A'}</dd>
          </div>
        ))}
      </dl>
    </GlassCard>
  )
}
