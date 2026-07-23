import { apiClient } from './apiClient'

const OWM_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

/**
 * Weather data.
 *
 * The brief asks for OpenWeather, which needs a signed-up API key
 * (VITE_OPENWEATHER_API_KEY in your .env). If that key isn't set, this
 * service transparently falls back to Open-Meteo — a free, key-free API —
 * so the app is fully functional out of the box. Both paths return the same
 * normalized shape so components never need to know which one answered.
 */
export async function getCurrentWeather(lat, lon) {
  if (OWM_KEY) {
    const { data } = await apiClient.get('https://api.openweathermap.org/data/2.5/weather', {
      params: { lat, lon, appid: OWM_KEY, units: 'metric' },
    })
    return {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      sunrise: new Date(data.sys.sunrise * 1000),
      sunset: new Date(data.sys.sunset * 1000),
      source: 'openweather',
    }
  }

  const { data } = await apiClient.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature',
      daily: 'sunrise,sunset',
      timezone: 'auto',
    },
  })

  const wmo = weatherCodeToCondition(data.current.weather_code)

  return {
    temp: Math.round(data.current.temperature_2m),
    feelsLike: Math.round(data.current.apparent_temperature),
    condition: wmo.condition,
    description: wmo.description,
    icon: wmo.icon,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    sunrise: new Date(data.daily.sunrise[0]),
    sunset: new Date(data.daily.sunset[0]),
    source: 'open-meteo',
  }
}

export async function getFiveDayForecast(lat, lon) {
  if (OWM_KEY) {
    const { data } = await apiClient.get('https://api.openweathermap.org/data/2.5/forecast', {
      params: { lat, lon, appid: OWM_KEY, units: 'metric' },
    })
    // OpenWeather's free tier returns 3-hourly slots; bucket into daily min/max.
    const byDay = {}
    data.list.forEach((slot) => {
      const day = slot.dt_txt.split(' ')[0]
      byDay[day] ??= { temps: [], icon: slot.weather[0].icon, condition: slot.weather[0].main }
      byDay[day].temps.push(slot.main.temp)
    })
    return Object.entries(byDay)
      .slice(0, 5)
      .map(([date, info]) => ({
        date,
        min: Math.round(Math.min(...info.temps)),
        max: Math.round(Math.max(...info.temps)),
        icon: info.icon,
        condition: info.condition,
      }))
  }

  const { data } = await apiClient.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      daily: 'temperature_2m_min,temperature_2m_max,weather_code',
      timezone: 'auto',
      forecast_days: 5,
    },
  })

  return data.daily.time.map((date, i) => {
    const wmo = weatherCodeToCondition(data.daily.weather_code[i])
    return {
      date,
      min: Math.round(data.daily.temperature_2m_min[i]),
      max: Math.round(data.daily.temperature_2m_max[i]),
      icon: wmo.icon,
      condition: wmo.condition,
    }
  })
}

/** Maps WMO weather codes (used by Open-Meteo) to a condition label + emoji icon. */
function weatherCodeToCondition(code) {
  const table = {
    0: { condition: 'Clear', description: 'Clear sky', icon: '☀️' },
    1: { condition: 'Mostly Clear', description: 'Mainly clear', icon: '🌤️' },
    2: { condition: 'Partly Cloudy', description: 'Partly cloudy', icon: '⛅' },
    3: { condition: 'Overcast', description: 'Overcast', icon: '☁️' },
    45: { condition: 'Fog', description: 'Fog', icon: '🌫️' },
    48: { condition: 'Fog', description: 'Depositing rime fog', icon: '🌫️' },
    51: { condition: 'Drizzle', description: 'Light drizzle', icon: '🌦️' },
    61: { condition: 'Rain', description: 'Slight rain', icon: '🌧️' },
    63: { condition: 'Rain', description: 'Moderate rain', icon: '🌧️' },
    65: { condition: 'Heavy Rain', description: 'Heavy rain', icon: '🌧️' },
    71: { condition: 'Snow', description: 'Slight snow fall', icon: '🌨️' },
    73: { condition: 'Snow', description: 'Moderate snow fall', icon: '🌨️' },
    75: { condition: 'Heavy Snow', description: 'Heavy snow fall', icon: '❄️' },
    80: { condition: 'Showers', description: 'Rain showers', icon: '🌦️' },
    95: { condition: 'Thunderstorm', description: 'Thunderstorm', icon: '⛈️' },
    96: { condition: 'Thunderstorm', description: 'Thunderstorm with hail', icon: '⛈️' },
  }
  return table[code] || { condition: 'Unknown', description: 'Conditions unavailable', icon: '🌡️' }
}
