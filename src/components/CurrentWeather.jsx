/** Big card with the weather right now. */
export default function CurrentWeather({ city, current, unitSymbol }) {
  return (
    <section className="card current" aria-labelledby="current-title">
      <div>
        <h2 id="current-title">{city.name}</h2>
        <p className="muted">{[city.admin1, city.country].filter(Boolean).join(', ')}</p>
      </div>

      <div className="current__main">
        <span className="current__icon" aria-hidden="true">
          {current.icon}
        </span>
        <span className="current__temp">
          {current.temperature}
          {unitSymbol}
        </span>
      </div>
      <p className="current__label">{current.label}</p>

      <dl className="current__details">
        <div>
          <dt>Feels like</dt>
          <dd>
            {current.feelsLike}
            {unitSymbol}
          </dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{current.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{current.windSpeed} km/h</dd>
        </div>
      </dl>
    </section>
  )
}
