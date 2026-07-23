import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi'

/** Consistent, friendly "this section failed" state — never leave a blank card. */
export default function ErrorState({ title = 'Couldn\u2019t load this section', message, onRetry }) {
  return (
    <div className="card p-6 sm:p-7 flex flex-col items-center text-center gap-3">
      <div className="h-11 w-11 rounded-full bg-coral-500/10 flex items-center justify-center text-coral-500">
        <FiAlertTriangle size={20} />
      </div>
      <h3 className="font-semibold">{title}</h3>
      {message && <p className="text-sm text-midnight-900/60 dark:text-sand-100/60 max-w-sm">{message}</p>}
      {onRetry && (
        <button onClick={onRetry} className="btn-ghost mt-1 text-sm">
          <FiRefreshCw size={14} /> Try again
        </button>
      )}
    </div>
  )
}
