import { useEffect, useState } from 'react'
import { searchCities } from '../api/weather'

const DEBOUNCE_MS = 300

/** Text input with a dropdown of matching cities. */
export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [error, setError] = useState(null)

  // Wait until the user stops typing before calling the API.
  useEffect(() => {
    if (query.trim().length < 2) return

    const controller = new AbortController()
    const timer = setTimeout(() => {
      searchCities(query, { signal: controller.signal })
        .then((cities) => {
          setResults(cities)
          setError(null)
        })
        .catch((err) => {
          if (err.name !== 'AbortError') setError(err.message)
        })
    }, DEBOUNCE_MS)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  // Only show results while the search term is long enough.
  const visibleResults = query.trim().length >= 2 ? results : []

  function choose(city) {
    onSelect(city)
    setQuery('')
    setResults([])
  }

  return (
    <div className="search">
      <label htmlFor="city-search" className="visually-hidden">
        Search for a city
      </label>
      <input
        id="city-search"
        type="search"
        placeholder="Search for a city…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />

      {error && <p className="search__error">{error}</p>}

      {visibleResults.length > 0 && (
        <ul className="search__results" role="listbox" aria-label="Matching cities">
          {visibleResults.map((city) => (
            <li key={city.id}>
              <button type="button" onClick={() => choose(city)}>
                <strong>{city.name}</strong>
                <span>{[city.admin1, city.country].filter(Boolean).join(', ')}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
