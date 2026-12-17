import { apiClient } from './apiClient'

const STORAGE_KEY = 'horizonhop_api_ninjas_key'
const LEGACY_STORAGE_KEY = 'voyage_api_ninjas_key'

/**
 * Get active API Ninjas API key from environment variable or localStorage.
 */
export function getNinjaApiKey() {
  const envKey = import.meta.env.VITE_API_NINJAS_KEY
  if (envKey && envKey.trim()) return envKey.trim()
  try {
    return (
      localStorage.getItem(STORAGE_KEY)?.trim() ||
      localStorage.getItem(LEGACY_STORAGE_KEY)?.trim() ||
      ''
    )
  } catch {
    return ''
  }
}

/**
 * Persist user-provided API Ninjas API key into localStorage.
 */
export function saveNinjaApiKey(key) {
  try {
    if (key?.trim()) {
      localStorage.setItem(STORAGE_KEY, key.trim())
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch (err) {
    console.warn('Could not save API Ninjas key', err)
  }
}

/**
 * Check if an API Ninjas key is configured.
 */
export function hasNinjaApiKey() {
  return Boolean(getNinjaApiKey())
}

/**
 * Fetch accurate city facts from API Ninjas City API.
 * Endpoint: https://api.api-ninjas.com/v1/city?name={cityName}
 * Header: X-Api-Key: {apiKey}
 */
export async function getCityNinja(cityName) {
  if (!cityName?.trim()) return null

  const apiKey = getNinjaApiKey()
  if (!apiKey) {
    return null
  }

  try {
    const { data } = await apiClient.get('https://api.api-ninjas.com/v1/city', {
      params: { name: cityName.trim() },
      headers: {
        'X-Api-Key': apiKey,
      },
    })

    if (!Array.isArray(data) || data.length === 0) return null

    const city = data[0]
    return {
      name: city.name,
      lat: city.latitude,
      lon: city.longitude,
      country: city.country,
      population: city.population,
      isCapital: city.is_capital,
      source: 'API Ninjas',
    }
  } catch (err) {
    console.warn('API Ninjas City lookup failed:', err?.response?.data || err.message)
    return null
  }
}
