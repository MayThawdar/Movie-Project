import { Link } from 'react-router'

// Change the app name here later
const MOVIQUE = 'LOGO'

function Header({
  type,
  changeType,
  isAnimation,
  chooseAnimation,
  showMoods,
  toggleMoods,
  input,
  setInput,
  handleSubmit,
  search,
  clearSearch,
}) {
  return (
    <header className="header">
      <span className="logo">MOVIQUE</span>

      <nav className="nav">
        <button
          className={type === 'movie' && !isAnimation && !showMoods ? 'nav-link active' : 'nav-link'}
          onClick={() => changeType('movie')}
        >
          Movies
        </button>
        <button
          className={type === 'tv' && !showMoods ? 'nav-link active' : 'nav-link'}
          onClick={() => changeType('tv')}
        >
          Series
        </button>
        <button
          className={isAnimation ? 'nav-link active' : 'nav-link'}
          onClick={chooseAnimation}
        >
          Animation
        </button>
        <button
          className={showMoods ? 'nav-link active' : 'nav-link'}
          onClick={toggleMoods}
        >
          Mood
        </button>
        {/* Goes to the Watchlist page */}
        <Link to="/watchlist" className="nav-link">
          Watchlist
        </Link>
      </nav>

      <form className="header-search" onSubmit={handleSubmit}>
        <input
          type="search"
          aria-label="Search"
          placeholder="Search..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        {search && (
          <button type="button" className="nav-link" onClick={clearSearch}>
            Clear
          </button>
        )}
      </form>
    </header>
  )
}

export default Header