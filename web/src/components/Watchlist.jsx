import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import MovieCard from './MovieCard'

const API = 'http://localhost:8000'

function Watchlist() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Ask PHP for the saved titles when the page opens
  useEffect(() => {
    fetch(`${API}/watchlist.php`)
      .then((res) => res.json())
      .then((json) => {
        if (json.error) {
          setError(json.error)
        } else {
          setItems(json.items || [])
        }
      })
      .catch(() => setError('Cannot reach PHP server'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
    {/* Same round button as the Detail page, but goes to Home */}
      <Link to="/" className="back-button" aria-label="Back to home">
        ‹
      </Link>

      <h1>My Watchlist</h1>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="status">Your watchlist is empty.</p>
      )}

      <div className="movie-list">
        {items.map((row) => {
          // The database uses different names, so change them to what MovieCard expects
          const item = {
            id: row.tmdb_id,
            title: row.title,
            poster_path: row.poster_path,
            release_date: row.release_year ? `${row.release_year}-01-01` : '',
            vote_average: Number(row.rating) || 0,
          }
          return (
            <MovieCard key={`${row.type}-${row.tmdb_id}`} item={item} type={row.type} />
          )
        })}
      </div>
    </div>
  )
}

export default Watchlist