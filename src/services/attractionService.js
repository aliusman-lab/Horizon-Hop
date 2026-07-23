import { apiClient } from './apiClient'
import fallbackAttractions, { genericFallback } from '../data/fallbackAttractions'

/**
 * Tourist attractions.
 *
 * There's no single free + reliable global "attractions" API, so this uses
 * Wikipedia's free, key-free GeoSearch API to find notable nearby articles,
 * then pulls a short summary + thumbnail for each. If that comes back empty
 * (rate limited, offline, obscure location), we drop back to the curated
 * fallbackAttractions.js dataset, and finally to a generic placeholder set —
 * so this section is never blank.
 */
export async function getAttractions(cityName, lat, lon) {
  try {
    const { data: geoData } = await apiClient.get('https://en.wikipedia.org/w/api.php', {
      params: {
        action: 'query',
        list: 'geosearch',
        gscoord: `${lat}|${lon}`,
        gsradius: 10000,
        gslimit: 8,
        format: 'json',
        origin: '*',
      },
    })

    const pages = geoData?.query?.geosearch || []
    if (!pages.length) throw new Error('No geosearch results')

    const titles = pages.map((p) => p.title).join('|')
    const { data: summaryData } = await apiClient.get('https://en.wikipedia.org/w/api.php', {
      params: {
        action: 'query',
        prop: 'pageimages|extracts',
        piprop: 'thumbnail',
        pithumbsize: 500,
        exintro: true,
        explaintext: true,
        exsentences: 2,
        titles,
        format: 'json',
        origin: '*',
      },
    })

    const pageMap = summaryData?.query?.pages || {}
    const attractions = Object.values(pageMap)
      .filter((p) => p.extract)
      .map((p) => ({
        name: p.title,
        description: p.extract,
        image: p.thumbnail?.source || null,
      }))
      .slice(0, 6)

    if (!attractions.length) throw new Error('No usable summaries')
    return attractions
  } catch {
    const key = cityName?.toLowerCase().trim()
    return fallbackAttractions[key] || genericFallback(cityName)
  }
}
