import { Link } from 'react-router-dom'
import { FiCompass } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-[75vh] pt-20 flex flex-col items-center justify-center text-center px-4 gap-4">
      <div className="h-14 w-14 rounded-full bg-coral-500/10 text-coral-500 flex items-center justify-center">
        <FiCompass size={24} />
      </div>
      <h1 className="text-3xl font-display font-semibold">Off the map</h1>
      <p className="text-midnight-900/60 dark:text-sand-100/60 max-w-sm">This page doesn't exist. Let's get you back on route.</p>
      <Link to="/" className="btn-primary mt-2">Back home</Link>
    </div>
  )
}
