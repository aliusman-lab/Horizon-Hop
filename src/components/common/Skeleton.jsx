/** Generic shimmering placeholder block — sizes are passed in via className. */
export function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />
}

/** A ready-made skeleton that mirrors the shape of a GlassCard section. */
export function CardSkeleton({ lines = 3 }) {
  return (
    <div className="card p-6 sm:p-7">
      <Skeleton className="h-5 w-1/3 mb-5" />
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>
    </div>
  )
}
