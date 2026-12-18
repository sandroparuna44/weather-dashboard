// Talks to the free Open-Meteo APIs (no API key needed).
// Docs: https://open-meteo.com/en/docs

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

/**
 * Find cities that match a search term.
 * Returns an array of { id, name, country, admin1, latitude, longitude }.
 */
export async function searchCities(query, { signal } = {}) {
  const term = query.trim()
  if (term.length < 2) return []

  const params = new URLSearchParams({ name: term, count: '5', language: 'en', format: 'json' })
  const response = await fetch(`${GEOCODING_URL}?${params}`, { signal })
  if (!response.ok) throw new Error('Could not search for cities. Please try again.')

  const data = await response.json()
  return (data.results ?? []).map((city) => ({
    id: city.id,
    name: city.name,
    country: city.country ?? '',
    admin1: city.admin1 ?? '',
    latitude: city.latitude,
    longitude: city.longitude,
  }))
}

/**
 * Get current conditions and a 7-day forecast for a location.
 * unit is 'celsius' or 'fahrenheit'.
 */
export async function getForecast({ latitude, longitude }, unit = 'celsius', { signal } = {}) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
    temperature_unit: unit,
    wind_speed_unit: 'kmh',
  })

  const response = await fetch(`${FORECAST_URL}?${params}`, { signal })
  if (!response.ok) throw new Error('Could not load the forecast. Please try again.')

  const data = await response.json()
  return toForecast(data)
}

/** Turn the raw API response into a shape that is easy to render. */
export function toForecast(data) {
  const { current, daily } = data
  return {
    current: {
      temperature: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      isDay: current.is_day === 1,
      ...describeWeather(current.weather_code),
    },
    days: daily.time.map((date, i) => ({
      date,
      max: Math.round(daily.temperature_2m_max[i]),
      min: Math.round(daily.temperature_2m_min[i]),
      rainChance: daily.precipitation_probability_max?.[i] ?? null,
      ...describeWeather(daily.weather_code[i]),
    })),
  }
}

// WMO weather codes used by Open-Meteo, grouped into readable labels.
const WEATHER_CODES = [
  { codes: [0], label: 'Clear sky', icon: '☀️' },
  { codes: [1, 2], label: 'Partly cloudy', icon: '⛅' },
  { codes: [3], label: 'Overcast', icon: '☁️' },
  { codes: [45, 48], label: 'Fog', icon: '🌫️' },
  { codes: [51, 53, 55, 56, 57], label: 'Drizzle', icon: '🌦️' },
  { codes: [61, 63, 65, 66, 67, 80, 81, 82], label: 'Rain', icon: '🌧️' },
  { codes: [71, 73, 75, 77, 85, 86], label: 'Snow', icon: '❄️' },
  { codes: [95, 96, 99], label: 'Thunderstorm', icon: '⛈️' },
]

export function describeWeather(code) {
  const match = WEATHER_CODES.find((group) => group.codes.includes(code))
  return match ? { label: match.label, icon: match.icon } : { label: 'Unknown', icon: '🌡️' }
}
