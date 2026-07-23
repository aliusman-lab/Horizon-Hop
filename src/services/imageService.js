import { apiClient } from './apiClient'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY

/**
 * Destination photo gallery.
 * Requires a free Unsplash Developer key (VITE_UNSPLASH_ACCESS_KEY) for
 * live, query-matched results. Without a key, we fall back to a themed set
 * of travel photos so the gallery is never empty — just less specific.
 */
export async function getDestinationImages(query, count = 9) {
  if (UNSPLASH_KEY) {
    try {
      const { data } = await apiClient.get('https://api.unsplash.com/search/photos', {
        params: { query: `${query} travel landmark`, per_page: count, orientation: 'squarish' },
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
      })
      if (data?.results?.length) {
        return data.results.map((photo) => ({
          id: photo.id,
          small: photo.urls.small,
          regular: photo.urls.regular,
          full: photo.urls.full,
          alt: photo.alt_description || query,
          credit: photo.user?.name,
          creditUrl: photo.user?.links?.html,
        }))
      }
    } catch {
      // fall through to the offline fallback below
    }
  }

  return fallbackGallery(query, count)
}

/** Deterministic placeholder gallery (no API key required, never fails). */
function fallbackGallery(seed, count) {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${seed}-${i}`,
    small: `https://picsum.photos/seed/${encodeURIComponent(seed)}${i}/500/500`,
    regular: `https://picsum.photos/seed/${encodeURIComponent(seed)}${i}/1200/900`,
    full: `https://picsum.photos/seed/${encodeURIComponent(seed)}${i}/1800/1350`,
    alt: `${seed} travel photo`,
    credit: 'Picsum (placeholder — add an Unsplash key for real photos)',
    creditUrl: null,
  }))
}
