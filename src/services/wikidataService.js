import { apiClient } from './apiClient'

/**
 * Wikimedia API Client Configuration:
 *
 * For unauthenticated client CORS requests:
 * - `origin: '*'` must be passed as a query parameter (MediaWiki specification).
 * - For authenticated requests, Origin header must match one of the allowed origins
 *   (e.g., https://en.wikipedia.org or https://meta.wikimedia.org).
 * - An informative Api-User-Agent / User-Agent is recommended by Wikimedia robot policy.
 */
const WIKIMEDIA_HEADERS = {
  'Api-User-Agent': 'HorizonHopTravelPlanner/1.0 (https://horizonhop.app; contact@horizonhop.app)',
}

/**
 * Fetch detailed structured entity data from Wikidata (https://www.wikidata.org/w/api.php)
 * Retrieves official population, elevation, land area, official website, and official image.
 */
export async function getWikidataCity(cityName, countryHint = '') {
  if (!cityName?.trim()) return null

  try {
    // Step 1: Search for Wikidata entity matching the city name
    const searchQuery = countryHint ? `${cityName.trim()} ${countryHint}` : cityName.trim()
    const { data: searchData } = await apiClient.get('https://www.wikidata.org/w/api.php', {
      params: {
        action: 'wbsearchentities',
        search: searchQuery,
        language: 'en',
        type: 'item',
        limit: 5,
        format: 'json',
        origin: '*',
      },
      headers: WIKIMEDIA_HEADERS,
    })

    const items = searchData?.search
    if (!items || items.length === 0) return null

    // Pick best match: prefer items described as city, municipality, capital, or human settlement
    const bestMatch =
      items.find((it) => {
        const desc = (it.description || '').toLowerCase()
        return (
          desc.includes('city') ||
          desc.includes('capital') ||
          desc.includes('municipality') ||
          desc.includes('settlement') ||
          desc.includes('town')
        )
      }) || items[0]

    const entityId = bestMatch.id
    if (!entityId) return null

    // Step 2: Fetch detailed entity claims
    const { data: entityData } = await apiClient.get('https://www.wikidata.org/w/api.php', {
      params: {
        action: 'wbgetentities',
        ids: entityId,
        props: 'claims|descriptions|labels|sitelinks',
        languages: 'en',
        format: 'json',
        origin: '*',
      },
      headers: WIKIMEDIA_HEADERS,
    })

    const entity = entityData?.entities?.[entityId]
    if (!entity) return null

    const claims = entity.claims || {}

    // P18: Image (filename on Wikimedia Commons)
    const p18Claim = claims.P18?.[0]?.mainsnak?.datavalue?.value
    const p18ImageUrl = p18Claim
      ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p18Claim)}?width=1600`
      : null

    // P1082: Population (latest claim)
    const popClaims = claims.P1082 || []
    const latestPop = popClaims.length > 0 ? popClaims[popClaims.length - 1]?.mainsnak?.datavalue?.value?.amount : null
    const population = latestPop ? parseInt(latestPop.replace(/^\+/, ''), 10) : null

    // P2046: Area (square kilometers)
    const areaVal = claims.P2046?.[0]?.mainsnak?.datavalue?.value?.amount
    const areaKm2 = areaVal ? parseFloat(areaVal.replace(/^\+/, '')) : null

    // P2044: Elevation above sea level (meters)
    const elevVal = claims.P2044?.[0]?.mainsnak?.datavalue?.value?.amount
    const elevationM = elevVal ? parseFloat(elevVal.replace(/^\+/, '')) : null

    // P856: Official website URL
    const websiteUrl = claims.P856?.[0]?.mainsnak?.datavalue?.value || null

    // P31: Instance of (check if it is capital)
    const instanceOf = (claims.P31 || []).map((c) => c.mainsnak?.datavalue?.value?.id)
    const isCapital = instanceOf.includes('Q5119') || instanceOf.includes('Q515')

    // Sitelinks: English Wikipedia title
    const wikipediaTitle = entity.sitelinks?.enwiki?.title || bestMatch.label || cityName

    return {
      id: entityId,
      label: entity.labels?.en?.value || bestMatch.label,
      description: entity.descriptions?.en?.value || bestMatch.description,
      wikipediaTitle,
      wikidataUrl: `https://www.wikidata.org/wiki/${entityId}`,
      population,
      areaKm2: areaKm2 ? Math.round(areaKm2 * 10) / 10 : null,
      elevationM: elevationM != null ? Math.round(elevationM) : null,
      websiteUrl,
      isCapital,
      p18ImageUrl,
      p18Filename: p18Claim || null,
      source: 'Wikidata',
    }
  } catch (err) {
    console.warn('Wikidata query failed:', err.message)
    return null
  }
}

/**
 * Fetch rich Wikipedia lead summary, high-resolution original lead image, and article URL.
 * Uses Wikipedia Action API with prop=pageimages|extracts|info and origin=*
 */
export async function getWikipediaCitySummary(titleOrCity) {
  if (!titleOrCity?.trim()) return null

  try {
    const { data } = await apiClient.get('https://en.wikipedia.org/w/api.php', {
      params: {
        action: 'query',
        prop: 'pageimages|extracts|info|description',
        inprop: 'url',
        piprop: 'original|thumbnail',
        pithumbsize: 1600,
        titles: titleOrCity.trim(),
        format: 'json',
        origin: '*',
        exintro: true,
        explaintext: true,
        exsentences: 3,
        redirects: 1,
      },
      headers: WIKIMEDIA_HEADERS,
    })

    const pages = data?.query?.pages
    if (!pages) return null

    const page = Object.values(pages)[0]
    if (!page || page.missing != null) return null

    const rawExtract = page.extract || ''
    // Clean up any stray markup or bracket citations
    const extract = rawExtract.replace(/\[\d+\]/g, '').trim()

    return {
      pageId: page.pageid,
      title: page.title,
      description: page.description || null,
      extract: extract || null,
      heroImage: page.original?.source || page.thumbnail?.source || null,
      thumbnail: page.thumbnail?.source || null,
      fullUrl: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
      source: 'Wikipedia',
    }
  } catch (err) {
    console.warn('Wikipedia summary query failed:', err.message)
    return null
  }
}

/**
 * Fetch genuine photographs directly embedded in the Wikipedia article.
 */
export async function getWikipediaArticleImages(articleTitle, count = 8) {
  if (!articleTitle?.trim()) return []

  try {
    const { data } = await apiClient.get('https://en.wikipedia.org/w/api.php', {
      params: {
        action: 'query',
        titles: articleTitle.trim(),
        generator: 'images',
        gimlimit: count + 8,
        prop: 'imageinfo',
        iiprop: 'url|size|extmetadata',
        iiurlwidth: 1200,
        format: 'json',
        origin: '*',
      },
      headers: WIKIMEDIA_HEADERS,
    })

    const pages = data?.query?.pages
    if (!pages) return []

    const excludedTerms = [
      'flag', 'coat_of_arms', 'coat of arms', 'seal', 'logo', 'map', 'locator',
      'diagram', 'icon', 'symbol', '.svg', '.pdf', '.ogg', '.webm', 'commons-logo', 'oojs'
    ]

    return Object.values(pages)
      .filter((page) => {
        const titleLower = (page.title || '').toLowerCase()
        return !excludedTerms.some((term) => titleLower.includes(term)) && page.imageinfo?.[0]?.thumburl
      })
      .map((page) => {
        const info = page.imageinfo[0]
        const rawTitle = page.title.replace(/^File:/i, '').replace(/\.[^/.]+$/, '').replace(/_/g, ' ')
        return {
          id: `wiki-art-${page.pageid}`,
          small: info.thumburl ? info.thumburl.replace(/\/\d+px-/, '/450px-') : info.thumburl,
          regular: info.thumburl || info.url,
          full: info.url,
          alt: `${rawTitle} - ${articleTitle}`,
          caption: rawTitle,
          credit: 'Wikipedia / Wikimedia Commons',
          creditUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
          source: 'Wikipedia Article',
        }
      })
      .slice(0, count)
  } catch (err) {
    console.warn('Wikipedia article images query failed:', err.message)
    return []
  }
}

/**
 * Fetch exact, real travel photos for the city using Wikimedia Commons and Wikipedia.
 * Ensures images are genuine photographs (filtered against SVG diagrams, maps, coats of arms, flags).
 */
export async function getRealCityImages(cityName, count = 12) {
  if (!cityName?.trim()) return []

  const cleanName = cityName.trim()
  try {
    const { data } = await apiClient.get('https://commons.wikimedia.org/w/api.php', {
      params: {
        action: 'query',
        generator: 'search',
        gsrsearch: `${cleanName} -filetype:svg -filetype:pdf -filetype:ogg -filetype:webm -icon -map -flag -diagram -coat`,
        gsrnamespace: 6, // File namespace
        prop: 'imageinfo',
        iiprop: 'url|extmetadata|size',
        iiurlwidth: 1200,
        format: 'json',
        origin: '*',
        gsrlimit: count + 8,
      },
      headers: WIKIMEDIA_HEADERS,
    })

    const pages = data?.query?.pages
    if (!pages) return []

    const excludedTerms = [
      'flag', 'coat_of_arms', 'coat of arms', 'seal', 'logo', 'map', 'locator',
      'diagram', 'icon', 'symbol', '.svg', '.ogg', '.pdf', '.webm'
    ]

    const results = Object.values(pages)
      .sort((a, b) => (a.index || 0) - (b.index || 0))
      .map((page) => {
        const info = page.imageinfo?.[0]
        if (!info) return null

        const title = page.title || ''
        const titleLower = title.toLowerCase()

        // Filter out non-photo assets
        if (excludedTerms.some((t) => titleLower.includes(t))) {
          return null
        }

        const stripHtml = (html) => (html ? html.replace(/<[^>]*>/g, '').trim() : '')
        const artist = stripHtml(info.extmetadata?.Artist?.value)
        const credit = artist || stripHtml(info.extmetadata?.Credit?.value) || 'Wikimedia Commons'
        const description = stripHtml(info.extmetadata?.ImageDescription?.value)
        const rawTitle = title.replace(/^File:/i, '').replace(/\.[^/.]+$/, '').replace(/_/g, ' ')

        const thumb = info.thumburl || info.url
        const small = info.thumburl ? info.thumburl.replace(/\/\d+px-/, '/450px-') : thumb

        return {
          id: String(page.pageid),
          small,
          regular: thumb,
          full: info.url,
          alt: description || rawTitle || `${cleanName} travel photography`,
          caption: rawTitle,
          credit,
          creditUrl: info.descriptionurl || null,
          source: 'Wikimedia Commons',
        }
      })
      .filter(Boolean)
      .slice(0, count)

    return results
  } catch (err) {
    console.warn('Real city images query failed:', err.message)
    return []
  }
}
