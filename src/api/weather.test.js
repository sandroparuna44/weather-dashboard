import { afterEach, describe, expect, it, vi } from 'vitest'
import { describeWeather, searchCities, toForecast } from './weather'

const rawForecast = {
  current: {
    temperature_2m: 12.6,
    apparent_temperature: 10.2,
    relative_humidity_2m: 70,
    wind_speed_10m: 14.4,
    weather_code: 2,
    is_day: 1,
  },
  daily: {
    time: ['2026-12-18', '2026-12-19'],
    weather_code: [61, 0],
    temperature_2m_max: [13.4, 9.6],
    temperature_2m_min: [4.5, 1.2],
    precipitation_probability_max: [80, 5],
  },
}

afterEach(() => vi.restoreAllMocks())

describe('describeWeather', () => {
  it('maps known codes to a label and icon', () => {
    expect(describeWeather(0)).toEqual({ label: 'Clear sky', icon: '☀️' })
    expect(describeWeather(63).label).toBe('Rain')
  })

  it('falls back for unknown codes', () => {
    expect(describeWeather(1234).label).toBe('Unknown')
  })
})

describe('toForecast', () => {
  it('rounds temperatures and builds one entry per day', () => {
    const forecast = toForecast(rawForecast)
    expect(forecast.current).toMatchObject({ temperature: 13, feelsLike: 10, label: 'Partly cloudy' })
    expect(forecast.days).toHaveLength(2)
    expect(forecast.days[0]).toMatchObject({ date: '2026-12-18', max: 13, min: 5, rainChance: 80, label: 'Rain' })
  })
})

describe('searchCities', () => {
  it('does not call the API for very short input', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    expect(await searchCities('a')).toEqual([])
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('returns simplified city objects', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [{ id: 1, name: 'Batumi', country: 'Georgia', admin1: 'Adjara', latitude: 41.6, longitude: 41.6 }],
      }),
    })
    const cities = await searchCities('Bat')
    expect(cities).toEqual([
      { id: 1, name: 'Batumi', country: 'Georgia', admin1: 'Adjara', latitude: 41.6, longitude: 41.6 },
    ])
  })

  it('throws a friendly error when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false })
    await expect(searchCities('Paris')).rejects.toThrow('Could not search for cities')
  })
})
