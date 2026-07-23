import { Suspense, lazy } from 'react'
import GlassCard from '../common/GlassCard'
import { Skeleton } from '../common/Skeleton'

// Lazy-loaded so the (fairly heavy) Leaflet bundle only downloads when this
// section actually scrolls into view / is needed.
const LeafletMap = lazy(() => import('./LeafletMap'))

export default function MapView({ name, country, lat, lon }) {
  if (lat == null || lon == null) return null

  return (
    <GlassCard delay={0.15} className="!p-3 sm:!p-4">
      <div className="px-3 pt-2 pb-3">
        <p className="eyebrow">On the map</p>
        <h3 className="font-semibold">{name}, {country}</h3>
      </div>
      <div className="h-72 sm:h-96 rounded-2xl overflow-hidden">
        <Suspense fallback={<Skeleton className="h-full w-full !rounded-2xl" />}>
          <LeafletMap name={name} lat={lat} lon={lon} />
        </Suspense>
      </div>
    </GlassCard>
  )
}
