import { useState, useEffect, useRef } from 'react'

export default function AirportSearch({ value, onChange }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([])
      return
    }

    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/airports?query=${encodeURIComponent(query)}`)
        const data = await res.json()
        setSuggestions(data)
        setIsOpen(true)
      } catch (err) {
        console.error('Airport search error:', err)
      }
    }, 300)

    return () => clearTimeout(timerRef.current)
  }, [query])

  const handleSelect = (airport) => {
    onChange(airport)
    setQuery(`${airport.code} — ${airport.name}`)
    setIsOpen(false)
  }

  return (
    <div className="search-field" ref={containerRef}>
      <label htmlFor="airport-search">Departure Airport</label>
      <input
        id="airport-search"
        type="text"
        placeholder="Search airport (e.g. Toronto, JFK, London...)"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          if (value) onChange(null)
        }}
        onFocus={() => suggestions.length > 0 && setIsOpen(true)}
        autoComplete="off"
      />
      {isOpen && suggestions.length > 0 && (
        <div className="airport-dropdown" id="airport-dropdown">
          {suggestions.map((airport) => (
            <div
              key={airport.code}
              className="airport-option"
              onClick={() => handleSelect(airport)}
            >
              <span className="airport-code">{airport.code}</span>
              <div className="airport-info">
                <div className="airport-name">{airport.name}</div>
                <div className="airport-location">
                  {airport.city}{airport.country ? `, ${airport.country}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
