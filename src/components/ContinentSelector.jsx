const CONTINENTS = [
  { id: 'europe', name: 'Europe', icon: '🏰' },
  { id: 'asia', name: 'Asia', icon: '🏯' },
  { id: 'north-america', name: 'N. America', icon: '🗽' },
  { id: 'south-america', name: 'S. America', icon: '🌎' },
  { id: 'africa', name: 'Africa', icon: '🌍' },
  { id: 'oceania', name: 'Oceania', icon: '🏝️' },
]

export default function ContinentSelector({ value, onChange }) {
  return (
    <div className="continent-section">
      <div className="section-label">Destination Continent</div>
      <div className="continent-grid" id="continent-grid">
        {CONTINENTS.map((c) => (
          <div
            key={c.id}
            className={`continent-card ${value === c.id ? 'continent-card--active' : ''}`}
            onClick={() => onChange(c.id)}
            id={`continent-${c.id}`}
          >
            <div className="continent-card__icon">{c.icon}</div>
            <div className="continent-card__name">{c.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
