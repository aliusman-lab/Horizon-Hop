import { apiClient } from './apiClient'

const FIELDS = 'name,capital,population,region,subregion,flags,currencies,languages,timezones,cca2'

/** Look up a country by name via the free, key-free REST Countries API. */
export async function getCountryInfo(countryName) {
  if (!countryName) return null

  try {
    const { data } = await apiClient.get(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`,
      { params: { fields: FIELDS } }
    )

    const country = Array.isArray(data) ? data[0] : data
    if (!country) return null

    return {
      officialName: country.name?.official,
      commonName: country.name?.common,
      capital: country.capital?.[0] || 'N/A',
      population: country.population,
      region: country.region,
      subregion: country.subregion,
      flag: country.flags?.svg || country.flags?.png,
      currencies: Object.values(country.currencies || {}).map((c) => `${c.name} (${c.symbol || ''})`),
      languages: Object.values(country.languages || {}),
      timezones: country.timezones || [],
    }
  } catch {
    return null
  }
}
