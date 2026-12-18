import { formatDay } from '../utils/formatDay'

/** Row of cards, one per day. */
export default function Forecast({ days, unitSymbol }) {
  return (
    <section className="card" aria-labelledby="forecast-title">
      <h2 id="forecast-title">7-day forecast</h2>
      <ol className="forecast">
        {days.map((day, i) => (
          <li key={day.date} className="forecast__day">
            <span className="forecast__name">{formatDay(day.date, i)}</span>
            <span className="forecast__icon" title={day.label} aria-label={day.label}>
              {day.icon}
            </span>
            <span className="forecast__temps">
              <strong>
                {day.max}
                {unitSymbol}
              </strong>{' '}
              <span className="muted">
                {day.min}
                {unitSymbol}
              </span>
            </span>
            {day.rainChance !== null && <span className="forecast__rain">💧 {day.rainChance}%</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}
