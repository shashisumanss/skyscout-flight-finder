export default function PriceCalendar({ data }) {
  if (!data || Object.keys(data).length === 0) return null

  const entries = Object.entries(data)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .slice(0, 30)

  const prices = entries.map(([, r]) => r.priceUSD || r.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)
  const range = maxPrice - minPrice || 1

  const getPriceClass = (price) => {
    const ratio = (price - minPrice) / range
    if (ratio < 0.33) return 'price-calendar__price--cheap'
    if (ratio < 0.66) return 'price-calendar__price--mid'
    return 'price-calendar__price--expensive'
  }

  return (
    <div className="price-calendar" id="price-calendar">
      <div className="price-calendar__title">
        📅 Price by Date — <span style={{ color: 'var(--success)', fontSize: '0.9rem' }}>Green = Cheapest</span>
      </div>
      <div className="price-calendar__grid">
        {entries.map(([date, flight]) => {
          const price = flight.priceUSD || flight.price
          const d = new Date(date + 'T00:00:00')
          const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

          return (
            <div key={date} className="price-calendar__cell">
              <div className="price-calendar__date">{formatted}</div>
              <div className={`price-calendar__price ${getPriceClass(price)}`}>
                ${Math.round(price)}
              </div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {flight.destinationCity}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
