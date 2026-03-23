import { useState, useCallback } from 'react'
import './index.css'
import Header from './components/Header'
import AirportSearch from './components/AirportSearch'
import ContinentSelector from './components/ContinentSelector'
import SearchFilters from './components/SearchFilters'
import FlightResults from './components/FlightResults'
import PriceCalendar from './components/PriceCalendar'
import LoadingState from './components/LoadingState'

function App() {
  const [origin, setOrigin] = useState(null)
  const [continent, setContinent] = useState('europe')
  const [filters, setFilters] = useState({
    month: 'anytime',
    maxStops: 'any',
    cabinClass: 'M',
    passengers: 1,
    nearbyAirports: false,
  })
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [sortBy, setSortBy] = useState('price')
  const [source, setSource] = useState(null)

  const handleSearch = useCallback(async () => {
    if (!origin) return

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const params = new URLSearchParams({
        origin: origin.code,
        continent,
        month: filters.month,
        maxStops: filters.maxStops,
        cabinClass: filters.cabinClass,
        passengers: filters.passengers,
        nearbyAirports: filters.nearbyAirports,
      })

      const response = await fetch(`/api/search?${params}`)
      if (!response.ok) throw new Error('Search failed')

      const data = await response.json()
      setResults(data.results)
      setSource(data.source)
    } catch (err) {
      setError('Failed to search flights. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [origin, continent, filters])

  const sortedResults = results ? [...results].sort((a, b) => {
    switch (sortBy) {
      case 'price': return (a.priceUSD || a.price) - (b.priceUSD || b.price)
      case 'duration': return (a.durationMinutes || 0) - (b.durationMinutes || 0)
      case 'stops': return a.stops - b.stops
      case 'date': return new Date(a.departDate) - new Date(b.departDate)
      default: return 0
    }
  }) : null

  const priceByDate = results ? results.reduce((acc, r) => {
    const date = r.departDate
    if (!acc[date] || (r.priceUSD || r.price) < (acc[date].priceUSD || acc[date].price)) {
      acc[date] = r
    }
    return acc
  }, {}) : null

  return (
    <div className="app-container">
      <Header />

      <section className="search-section" id="search-section">
        <div className="search-row">
          <AirportSearch
            value={origin}
            onChange={setOrigin}
          />
          <button
            className="search-button"
            onClick={handleSearch}
            disabled={!origin || loading}
            id="search-button"
          >
            <span>{loading ? '✈️ Searching...' : '🔍 Find Cheapest Flights'}</span>
          </button>
        </div>

        <div style={{ marginTop: 'var(--space-lg)' }}>
          <ContinentSelector
            value={continent}
            onChange={setContinent}
          />
        </div>

        <SearchFilters
          filters={filters}
          onChange={setFilters}
        />
      </section>

      {error && (
        <div className="error-banner" id="error-banner">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {loading && <LoadingState />}

      {sortedResults && !loading && (
        <>
          {priceByDate && Object.keys(priceByDate).length > 5 && (
            <PriceCalendar data={priceByDate} />
          )}
          <FlightResults
            results={sortedResults}
            sortBy={sortBy}
            onSortChange={setSortBy}
            source={source}
          />
        </>
      )}

      {!results && !loading && !error && (
        <div className="empty-state" id="empty-state">
          <div className="empty-state__icon">🌍</div>
          <div className="empty-state__title">Discover Incredible Flight Deals</div>
          <div className="empty-state__text">
            Select your departure airport and a continent to explore. We'll find the cheapest flights across all airlines, currencies, and booking sites.
          </div>
        </div>
      )}

      <footer className="footer">
        <p>SkyScout — Searching across airlines, currencies, and booking sites worldwide</p>
        <p style={{ marginTop: '4px' }}>Prices shown in original currency • Flexible dates for maximum savings</p>
      </footer>
    </div>
  )
}

export default App
