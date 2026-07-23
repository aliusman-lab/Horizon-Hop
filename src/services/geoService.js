import { apiClient } from './apiClient'

/**
 * Geocoding via Open-Meteo's free, key-free Geocoding API.
 * Turns a free-text search ("Hunza", "Paris") into coordinates + metadata
 * that every other service (weather, country info, time, map) depends on.
 */
export async function searchDestinations(query, count = 6) {
  if (!query?.trim()) return []

  const { data } = await apiClient.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: query.trim(), count, language: 'en', format: 'json' },
  })

  if (!data?.results?.length) return []

  return data.results.map((r) => ({
    id: `${r.id}`,
    name: r.name,
    country: r.country || r.country_code,
    countryCode: r.country_code,
    admin1: r.admin1,
    lat: r.latitude,
    lon: r.longitude,
    timezone: r.timezone,
    population: r.population,
  }))
}

/** Resolve a single best match — used when landing on the Destination page from a query string. */
export async function resolveDestination(query) {
  const results = await searchDestinations(query, 1)
  return results[0] || null
}
