export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <div className="header__icon">✈️</div>
        <h1 className="header__title">SkyScout</h1>
      </div>
      <p className="header__subtitle">
        Find the cheapest flights anywhere in the world. Search by continent, with flexible dates, across all airlines and currencies.
      </p>
      <div className="header__badge">
        🔎 Multi-source • Multi-currency • Flexible dates
      </div>
    </header>
  )
}
