import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

const apiResponse = {
  current: {
    temperature_2m: 8,
    apparent_temperature: 6,
    relative_humidity_2m: 60,
    wind_speed_10m: 10,
    weather_code: 0,
    is_day: 1,
  },
  daily: {
    time: ['2026-12-18'],
    weather_code: [0],
    temperature_2m_max: [10],
    temperature_2m_min: [2],
    precipitation_probability_max: [0],
  },
}

beforeEach(() => localStorage.clear())
afterEach(() => vi.restoreAllMocks())

describe('App', () => {
  it('shows the weather for the default city', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => apiResponse })
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Tbilisi' })).toBeInTheDocument()
    expect(screen.getByText('8°C')).toBeInTheDocument()
    expect(screen.getByText('Today')).toBeInTheDocument()
  })

  it('shows an error message when the API fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false })
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the forecast')
  })
})
