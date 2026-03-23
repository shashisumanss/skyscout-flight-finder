export default function LoadingState() {
  return (
    <div className="loading-container" id="loading-state">
      <div className="loading-plane">✈️</div>
      <div className="loading-text">Searching for the cheapest flights...</div>
      <div className="loading-subtext">Scanning airlines, currencies, and booking sites worldwide</div>
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-card" style={{ width: '100%', maxWidth: '700px' }}></div>
        ))}
      </div>
    </div>
  )
}
