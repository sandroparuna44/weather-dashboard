import { useEffect, useState } from 'react'
import { getForecast } from '../api/weather'

/**
 * Loads the forecast whenever the selected city or the unit changes.
 * Returns { forecast, status, error } where status is
 * 'idle' | 'loading' | 'success' | 'error'.
 */
export function useWeather(city, unit) {
  // `key` identifies which request the stored result belongs to.
  const key = city ? `${city.latitude},${city.longitude},${unit}` : null
  const [result, setResult] = useState({ key: null, forecast: null, error: null })

  useEffect(() => {
    if (!city) return

    // Cancel the request if the city changes before it finishes.
    const controller = new AbortController()
    const requestKey = `${city.latitude},${city.longitude},${unit}`

    getForecast(city, unit, { signal: controller.signal })
      .then((forecast) => setResult({ key: requestKey, forecast, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setResult({ key: requestKey, forecast: null, error: err.message })
      })

    return () => controller.abort()
  }, [city, unit])

  // While a new request is running we keep showing the previous forecast.
  let status = 'idle'
  if (key && result.key !== key) status = 'loading'
  else if (result.error) status = 'error'
  else if (result.forecast) status = 'success'

  return { forecast: result.forecast, status, error: result.error }
}
