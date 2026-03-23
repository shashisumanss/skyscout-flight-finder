import { useState } from 'react'

function getMonthOptions() {
  const options = [{ value: 'anytime', label: '✨ Anytime (Most Flexible)' }]
  const now = new Date()
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    options.push({ value, label })
  }
  return options
}

export default function SearchFilters({ filters, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const monthOptions = getMonthOptions()

  const update = (key, value) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="filters-section">
      <button
        className={`filters-toggle ${isOpen ? 'filters-toggle--open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        id="filters-toggle"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span>
          {isOpen ? 'Hide Filters' : 'More Filters'} — Maximize your savings
        </span>
      </button>

      {isOpen && (
        <div className="filters-grid" id="filters-grid">
          <div className="filter-group">
            <label htmlFor="filter-month">Travel Month</label>
            <select
              id="filter-month"
              value={filters.month}
              onChange={(e) => update('month', e.target.value)}
            >
              {monthOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-stops">Max Stops</label>
            <select
              id="filter-stops"
              value={filters.maxStops}
              onChange={(e) => update('maxStops', e.target.value)}
            >
              <option value="any">Any (Cheapest)</option>
              <option value="0">Direct Only</option>
              <option value="1">Max 1 Stop</option>
              <option value="2">Max 2 Stops</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-cabin">Cabin Class</label>
            <select
              id="filter-cabin"
              value={filters.cabinClass}
              onChange={(e) => update('cabinClass', e.target.value)}
            >
              <option value="M">Economy</option>
              <option value="W">Premium Economy</option>
              <option value="C">Business</option>
              <option value="F">First Class</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-passengers">Passengers</label>
            <select
              id="filter-passengers"
              value={filters.passengers}
              onChange={(e) => update('passengers', parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <div className="filter-checkbox">
              <input
                type="checkbox"
                id="filter-nearby"
                checked={filters.nearbyAirports}
                onChange={(e) => update('nearbyAirports', e.target.checked)}
              />
              <span>Include nearby airports (within 250km)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
