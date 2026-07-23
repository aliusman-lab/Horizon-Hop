import { apiClient } from './apiClient'

/**
 * Local time for the destination.
 * Tries WorldTimeAPI first (free, key-free, but occasionally flaky/rate-limited).
 * If it fails, we compute the same information entirely client-side using the
 * IANA timezone string (already returned by the geocoding step) and the
 * browser's built-in Intl API — so this never leaves a blank card.
 */
export async function getLocalTime(timezone) {
  if (timezone) {
    try {
      const { data } = await apiClient.get(`https://worldtimeapi.org/api/timezone/${timezone}`)
      return {
        datetime: new Date(data.datetime),
        timezone: data.timezone,
        utcOffset: data.utc_offset,
        source: 'worldtimeapi',
      }
    } catch {
      // fall through to the offline calculation below
    }
  }

  return computeTimeOffline(timezone)
}

function computeTimeOffline(timezone) {
  const tz = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
  const now = new Date()
  const offsetPart = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'shortOffset',
  })
    .formatToParts(now)
    .find((p) => p.type === 'timeZoneName')?.value

  return {
    datetime: now,
    timezone: tz,
    utcOffset: offsetPart || '',
    source: 'offline',
  }
}
