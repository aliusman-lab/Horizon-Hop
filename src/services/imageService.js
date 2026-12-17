import {
  getRealCityImages,
  getWikipediaCitySummary,
  getWikidataCity,
  getWikipediaArticleImages,
} from './wikidataService'

/**
 * Destination photo gallery with 100% GENUINE REAL-WORLD IMAGES.
 * Fetches verified photography from Wikipedia article lead, Wikidata official P18,
 * Wikipedia in-article photographs, and filtered Wikimedia Commons assets.
 * NO Unsplash images.
 */
export async function getDestinationImages(query, count = 9) {
  if (!query?.trim()) return []

  const cleanQuery = query.trim()

  try {
    // Concurrently fetch from Wikipedia, Wikidata, in-article gallery, and Commons search
    const [commonsImages, wikiSummary, wikidata, articleImages] = await Promise.allSettled([
      getRealCityImages(cleanQuery, count + 6),
      getWikipediaCitySummary(cleanQuery),
      getWikidataCity(cleanQuery),
      getWikipediaArticleImages(cleanQuery, count + 4),
    ])

    const images = commonsImages.status === 'fulfilled' ? commonsImages.value : []
    const summary = wikiSummary.status === 'fulfilled' ? wikiSummary.value : null
    const wd = wikidata.status === 'fulfilled' ? wikidata.value : null
    const inArticle = articleImages.status === 'fulfilled' ? articleImages.value : []

    const verifiedImages = []
    const seenUrls = new Set()

    const addImage = (img) => {
      if (!img || !img.regular) return
      const key = (img.full || img.regular).toLowerCase()
      if (!seenUrls.has(key)) {
        seenUrls.add(key)
        verifiedImages.push(img)
      }
    }

    // 1. Official lead photo from Wikipedia
    if (summary?.heroImage) {
      addImage({
        id: `wiki-lead-${cleanQuery}`,
        small: summary.thumbnail || summary.heroImage,
        regular: summary.heroImage,
        full: summary.heroImage,
        alt: `${summary.title || cleanQuery} - Official Lead Photography`,
        caption: `${summary.title || cleanQuery} (Lead Photo)`,
        credit: 'Wikipedia / Wikimedia Commons',
        creditUrl: summary.fullUrl || null,
        source: 'Wikipedia',
        isLead: true,
      })
    }

    // 2. Verified Wikidata official P18 portrait
    if (wd?.p18ImageUrl && wd.p18ImageUrl !== summary?.heroImage) {
      addImage({
        id: `wikidata-p18-${cleanQuery}`,
        small: wd.p18ImageUrl,
        regular: wd.p18ImageUrl,
        full: wd.p18ImageUrl,
        alt: `${cleanQuery} - Verified Wikidata Portrait`,
        caption: wd.p18Filename ? wd.p18Filename.replace(/\.[^/.]+$/, '').replace(/_/g, ' ') : `${cleanQuery} View`,
        credit: 'Wikidata / Wikimedia Commons',
        creditUrl: wd.wikidataUrl || null,
        source: 'Wikidata',
      })
    }

    // 3. Real photographs inside the Wikipedia article itself
    for (const artImg of inArticle) {
      addImage(artImg)
      if (verifiedImages.length >= count) break
    }

    // 4. Filtered real photography from Wikimedia Commons
    for (const img of images) {
      addImage(img)
      if (verifiedImages.length >= count) break
    }

    if (verifiedImages.length > 0) {
      return verifiedImages.slice(0, count)
    }
  } catch (err) {
    console.warn('Real image fetching encountered error:', err.message)
  }

  // If initial search yielded no images (e.g. compound query like "Hunza, Pakistan"),
  // retry with just the primary city name
  const primaryName = cleanQuery.split(',')[0].trim()
  if (primaryName && primaryName !== cleanQuery) {
    return getDestinationImages(primaryName, count)
  }

  return []
}
