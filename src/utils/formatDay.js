/** Turns '2026-12-18' into 'Today', 'Fri', etc. */
export function formatDay(isoDate, index) {
  if (index === 0) return 'Today'
  // Add a time so the date isn't shifted by the user's time zone.
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' })
}
