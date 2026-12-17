import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiMapPin, FiLoader, FiClock, FiX } from 'react-icons/fi'
import { useDebounce } from '../../hooks/useDebounce'
import { useSearchHistory } from '../../hooks/useSearchHistory'
import { searchDestinations } from '../../services/geoService'

export default function SearchBar({ large = false }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const debounced = useDebounce(query, 400)
  const navigate = useNavigate()
  const boxRef = useRef(null)
  const { history, addToHistory, clearHistory } = useSearchHistory()

  useEffect(() => {
    function handleClickOutside(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([])
      return
    }
    let cancelled = false
    setLoading(true)
    setError('')
    searchDestinations(debounced)
      .then((r) => {
        if (!cancelled) setResults(r)
      })
      .catch(() => {
        if (!cancelled) setError('Search is unavailable right now — check your connection.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [debounced])

  const goToDestination = (destination) => {
    setOpen(false)
    addToHistory({ id: destination.id ?? destination.name, name: destination.name, country: destination.country })
    navigate(`/destination/${encodeURIComponent(destination.name)}`, { state: destination })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (results[0]) goToDestination(results[0])
    else if (query.trim()) {
      addToHistory({ id: query.trim(), name: query.trim(), country: '' })
      navigate(`/destination/${encodeURIComponent(query.trim())}`)
    }
  }

  const handleDropdownWheel = (e) => {
    // Isolate dropdown scroll so scrolling the results never scrolls the background page
    const el = e.currentTarget
    const { scrollTop, scrollHeight, clientHeight } = el
    const delta = e.deltaY
    const isAtTop = scrollTop <= 0 && delta < 0
    const isAtBottom = Math.ceil(scrollTop + clientHeight) >= scrollHeight && delta > 0

    if (isAtTop || isAtBottom) {
      e.preventDefault()
    }
    e.stopPropagation()
  }

  return (
    <div ref={boxRef} className="relative w-full max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className={`glass flex items-center gap-3 rounded-full px-5 shadow-soft-lg ${large ? 'h-16' : 'h-14'}`}
      >
        <FiSearch className="text-coral-500 shrink-0" size={20} />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          type="text"
          placeholder="Search a city or country — try Skardu, Tokyo, Dubai..."
          className="flex-1 bg-transparent outline-none placeholder:text-midnight-900/40 dark:placeholder:text-sand-100/40 text-sm sm:text-base"
        />
        {loading && <FiLoader className="animate-spin text-coral-500" size={16} />}
        <button type="submit" className="btn-primary !px-5 !py-2.5 text-sm hidden sm:inline-flex">
          Search
        </button>
      </form>

      <AnimatePresence>
        {open && query.trim().length === 0 && history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 mt-3 card p-3 z-50 overscroll-contain shadow-soft-lg"
          >
            <div className="flex items-center justify-between px-1 pb-2">
              <span className="text-xs font-medium text-midnight-900/50 dark:text-sand-100/50 flex items-center gap-1.5">
                <FiClock size={12} /> Recent searches
              </span>
              <button
                onClick={clearHistory}
                className="text-xs text-midnight-900/40 dark:text-sand-100/40 hover:text-coral-500 flex items-center gap-1"
              >
                <FiX size={12} /> Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-2 px-1">
              {history.map((h) => (
                <button
                  key={h.id}
                  onClick={() => goToDestination(h)}
                  className="px-3 py-1.5 rounded-full bg-midnight-900/5 dark:bg-white/5 text-sm hover:bg-coral-500/10 transition-colors"
                >
                  {h.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {open && query.trim().length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            onWheel={handleDropdownWheel}
            onTouchMove={(e) => e.stopPropagation()}
            className="absolute left-0 right-0 mt-3 card p-2 max-h-80 overflow-y-auto overscroll-contain z-50 shadow-soft-lg bg-sand-50/95 dark:bg-midnight-900/95 backdrop-blur-xl border border-white/20 dark:border-white/10"
          >
            {error && <p className="p-3 text-sm text-coral-600">{error}</p>}
            {!error && !loading && results.length === 0 && (
              <p className="p-3 text-sm text-midnight-900/50 dark:text-sand-100/50">No matches yet — keep typing.</p>
            )}
            {results.map((r) => (
              <button
                key={r.id}
                onClick={() => goToDestination(r)}
                className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-coral-500/10 transition-colors cursor-pointer"
              >
                <FiMapPin className="text-coral-500 shrink-0" size={16} />
                <span className="text-sm">
                  <span className="font-medium text-midnight-900 dark:text-sand-100">{r.name}</span>
                  {r.admin1 && <span className="text-midnight-900/50 dark:text-sand-100/50">, {r.admin1}</span>}
                  <span className="text-midnight-900/50 dark:text-sand-100/50"> · {r.country}</span>
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
