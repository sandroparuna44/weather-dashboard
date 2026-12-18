import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import { useWeather } from './hooks/useWeather'
import { useLocalStorage } from './hooks/useLocalStorage'

const DEFAULT_CITY = {
  id: 611717,
  name: 'Tbilisi',
  admin1: 'Tbilisi',
  country: 'Georgia',
  latitude: 41.69411,
  longitude: 44.83368,
}

export default function App() {
  const [city, setCity] = useLocalStorage('weather:city', DEFAULT_CITY)
  const [unit, setUnit] = useLocalStorage('weather:unit', 'celsius')
  const { forecast, status, error } = useWeather(city, unit)

  const unitSymbol = unit === 'celsius' ? '°C' : '°F'

  function showMyLocation() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords
      setCity({ id: 'my-location', name: 'My location', admin1: '', country: '', latitude, longitude })
    })
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Weather Dashboard</h1>
        <div className="header__controls">
          <SearchBar onSelect={setCity} />
          <button type="button" className="button" onClick={showMyLocation}>
            📍 My location
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}
            aria-label={`Switch to ${unit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
          >
            {unit === 'celsius' ? '°F' : '°C'}
          </button>
        </div>
      </header>

      <main>
        {status === 'loading' && !forecast && <p className="status">Loading weather…</p>}
        {status === 'error' && (
          <p className="status status--error" role="alert">
            {error}
          </p>
        )}
        {forecast && (
          <div className={`grid ${status === 'loading' ? 'is-refreshing' : ''}`}>
            <CurrentWeather city={city} current={forecast.current} unitSymbol={unitSymbol} />
            <Forecast days={forecast.days} unitSymbol={unitSymbol} />
          </div>
        )}
      </main>

      <footer className="footer muted">
        Data from <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </div>
  )
}
