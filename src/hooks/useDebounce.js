import { useEffect, useState } from 'react'

/** Debounces a fast-changing value (e.g. search input) so we don't hammer APIs on every keystroke. */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
