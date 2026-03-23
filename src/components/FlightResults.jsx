export default function FlightResults({ results, sortBy, onSortChange, source }) {
  if (!results || results.length === 0) {
    return (
      <div className="empty-state" id="no-results">
        <div className="empty-state__icon">😔</div>
        <div className="empty-state__title">No flights found</div>
        <div className="empty-state__text">
          Try adjusting your filters, selecting a different continent, or widening your date range.
        </div>
      </div>
    )
  }

  const cheapestPrice = Math.min(...results.map(r => r.priceUSD || r.price))

  return (
    <section className="results-section" id="results-section">
      <div className="results-header">
        <div>
          <div className="results-count">
            <span>{results.length}</span> flights found
          </div>
        </div>
        <div className="results-meta">
          {source && (
            <span className="results-source">
              {source === 'demo' ? '🎭 Demo Mode' : '🔴 Live Data'}
            </span>
          )}
          <div className="sort-controls">
            {[
              { key: 'price', label: '💰 Price' },
              { key: 'duration', label: '⏱️ Duration' },
              { key: 'stops', label: '🔄 Stops' },
              { key: 'date', label: '📅 Date' },
            ].map((s) => (
              <button
                key={s.key}
                className={`sort-btn ${sortBy === s.key ? 'sort-btn--active' : ''}`}
                onClick={() => onSortChange(s.key)}
                id={`sort-${s.key}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flight-cards">
        {results.slice(0, 50).map((flight, index) => {
          const isCheapest = (flight.priceUSD || flight.price) === cheapestPrice && index === 0

          return (
            <div
              key={flight.id}
              className={`flight-card ${isCheapest ? 'flight-card--cheapest' : ''}`}
              style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
              id={`flight-card-${index}`}
            >
              {isCheapest && <div className="cheapest-tag">🏆 Cheapest</div>}

              <div className="flight-route">
                <div className="flight-airline">
                  {flight.airlineLogo && (
                    <img
                      className="flight-airline-logo"
                      src={flight.airlineLogo}
                      alt={flight.airline}
                      onError={(e) => { e.target.style.display = 'none' }}
                    />
                  )}
                  <span className="flight-airline-name">{flight.airline}</span>
                </div>

                <div className="flight-cities">
                  <div>
                    <div className="flight-city">
                      {flight.originCity || flight.origin}
                      <span className="flight-city-code"> {flight.origin}</span>
                    </div>
                    <div className="flight-date">{formatDate(flight.departDate)}</div>
                    <div className="flight-time">{flight.departTime}</div>
                  </div>

                  <div className="flight-path">
                    <div className="flight-path__duration">{flight.duration}</div>
                    <div className="flight-path__line"></div>
                    <div className={`flight-path__stops ${flight.stops === 0 ? 'flight-path__stops--direct' : ''}`}>
                      {flight.stops === 0 ? '✓ Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                      {flight.stopCities?.length > 0 && ` via ${flight.stopCities.join(', ')}`}
                    </div>
                  </div>

                  <div>
                    <div className="flight-city">
                      {flight.destinationCity || flight.destination}
                      <span className="flight-city-code"> {flight.destination}</span>
                    </div>
                    <div className="flight-country">{flight.destinationCountry}</div>
                  </div>
                </div>
              </div>

              <div className="flight-pricing">
                <div>
                  <div className="flight-price">
                    {formatPrice(flight.price, flight.currency)}
                  </div>
                  <div className="flight-currency">{flight.currency}</div>
                </div>

                <div className="flight-badges">
                  {flight.baggageIncluded && (
                    <span className="flight-badge flight-badge--baggage">🧳 Bag included</span>
                  )}
                  {flight.stops === 0 && (
                    <span className="flight-badge flight-badge--deal">✈️ Direct</span>
                  )}
                </div>

                <a
                  href={flight.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flight-book-btn"
                  id={`book-btn-${index}`}
                >
                  View Deal →
                </a>
              </div>
            </div>
          )
        })}
      </div>

      {results.length > 50 && (
        <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
          Showing top 50 of {results.length} results
        </div>
      )}
    </section>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function formatPrice(price, currency) {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(price)
  } catch {
    return `${currency} ${Math.round(price)}`
  }
}
