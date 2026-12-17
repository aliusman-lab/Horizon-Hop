import { getCityNinja, hasNinjaApiKey } from './cityNinjaService'
import { getWikidataCity, getWikipediaCitySummary } from './wikidataService'

/**
 * Unified City Intelligence.
 * Fuses API Ninjas City API with Wikidata and Wikipedia APIs
 * to deliver accurate geographical facts, verified population,
 * exact real lead photography, and authoritative summaries.
 */
export async function getUnifiedCityData(cityName, countryHint = '') {
  if (!cityName?.trim()) return null

  const cleanName = cityName.trim()

  // Execute queries concurrently
  const [ninjaData, wikiData, wikiSummary] = await Promise.allSettled([
    getCityNinja(cleanName),
    getWikidataCity(cleanName, countryHint),
    getWikipediaCitySummary(cleanName),
  ])

  const ninja = ninjaData.status === 'fulfilled' ? ninjaData.value : null
  const wikidata = wikiData.status === 'fulfilled' ? wikiData.value : null
  const summary = wikiSummary.status === 'fulfilled' ? wikiSummary.value : null

  // If Wikipedia title from Wikidata is different, we can get an even more accurate summary if initial was missing
  let finalSummary = summary
  if (!finalSummary && wikidata?.wikipediaTitle && wikidata.wikipediaTitle !== cleanName) {
    try {
      finalSummary = await getWikipediaCitySummary(wikidata.wikipediaTitle)
    } catch {
      // ignore
    }
  }

  // Determine best real hero image
  const heroImage =
    finalSummary?.heroImage ||
    wikidata?.p18ImageUrl ||
    finalSummary?.thumbnail ||
    null

  // Determine population with provenance
  let population = null
  let populationSource = null
  if (ninja?.population) {
    population = ninja.population
    populationSource = 'API Ninjas'
  } else if (wikidata?.population) {
    population = wikidata.population
    populationSource = 'Wikidata'
  }

  // Capital status
  const isCapital = Boolean(ninja?.isCapital ?? wikidata?.isCapital ?? false)

  return {
    name: ninja?.name || wikidata?.label || cleanName,
    country: ninja?.country || countryHint,
    lat: ninja?.lat ?? null,
    lon: ninja?.lon ?? null,
    population,
    populationSource,
    elevationM: wikidata?.elevationM ?? null,
    areaKm2: wikidata?.areaKm2 ?? null,
    isCapital,
    websiteUrl: wikidata?.websiteUrl ?? null,
    wikidataId: wikidata?.id ?? null,
    wikidataUrl: wikidata?.wikidataUrl ?? null,
    wikipediaTitle: finalSummary?.title || wikidata?.wikipediaTitle || cleanName,
    wikipediaUrl: finalSummary?.fullUrl || (wikidata?.wikipediaTitle ? `https://en.wikipedia.org/wiki/${encodeURIComponent(wikidata.wikipediaTitle)}` : null),
    description: finalSummary?.description || wikidata?.description || null,
    extract: finalSummary?.extract || null,
    heroImage,
    sourcesUsed: {
      ninja: Boolean(ninja),
      wikidata: Boolean(wikidata),
      wikipedia: Boolean(finalSummary),
    },
    hasNinjaKey: hasNinjaApiKey(),
  }
}
