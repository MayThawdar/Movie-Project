import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'

const API = 'http://localhost:8000'
const IMG = 'https://image.tmdb.org/t/p'

function Detail() {
  // Read :type and :id from the URL, e.g. /movie/550
  const { type, id } = useParams()
  // navigate lets us move between pages with code. navigate(-1) = go back one step.
  const navigate = useNavigate()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Watchlist: is this title saved? Is a request running? Did it fail?
  const [inList, setInList] = useState(false)
  const [listReady, setListReady] = useState(false)
  const [listBusy, setListBusy] = useState(false)
  const [listError, setListError] = useState('')

  // Load the details whenever the URL (type or id) changes
  useEffect(() => {
    setLoading(true)
    setError('')

    fetch(`${API}/details.php?type=${type}&id=${id}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.error) {
          setError(json.error)
          setData(null)
        } else {
          setData(json)
        }
      })
      .catch(() => setError('Could not load details'))
      .finally(() => setLoading(false))
  }, [type, id])

  // Ask PHP for the watchlist, then check if this title is in it
  useEffect(() => {
    setListReady(false)
    setListError('')

    fetch(`${API}/watchlist.php`)
      .then((res) => res.json())
      .then((json) => {
        const found = (json.items || []).some(
          (item) => item.tmdb_id === Number(id) && item.type === type
        )
        setInList(found)
        setListReady(true)
      })
      .catch(() => setListError('Could not check watchlist'))
  }, [type, id])

  if (loading) return <p className="status">Loading...</p>
  if (error) return <p className="status">{error}</p>
  if (!data) return null

  // Movies use "title", series use "name"
  const title = data.title || data.name
  const date = data.release_date || data.first_air_date
  const year = date ? date.slice(0, 4) : ''

  // Movies have "runtime" (minutes). Series have "number_of_seasons".
  let length = ''
  if (data.runtime) {
    length = `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m`
  } else if (data.number_of_seasons) {
    length = `${data.number_of_seasons} season(s)`
  }

  // Find a YouTube trailer inside the videos list
  const trailer = data.videos.results.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer'
  )

  // Show the first 12 cast members
  const cast = data.credits.cast.slice(0, 12)

  // Add to the watchlist, or remove if it is already there
  function toggleWatchlist() {
    setListBusy(true)
    setListError('')

    let request
    if (inList) {
      // REMOVE: the title is sent in the address
      request = fetch(`${API}/watchlist.php?tmdb_id=${id}&type=${type}`, {
        method: 'DELETE',
      })
    } else {
      // ADD: the title is sent as JSON in the body
      request = fetch(`${API}/watchlist.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tmdb_id: Number(id),
          type: type,
          title: title,
          poster_path: data.poster_path,
          release_year: year ? Number(year) : null,
          rating: data.vote_average,
        }),
      })
    }

    request
      .then((res) => {
        // 201 = added, 200 = deleted, 409 = was already added, 404 = was already gone
        if (res.ok || res.status === 409 || res.status === 404) {
          setInList(!inList)
        } else {
          setListError('Something went wrong. Try again.')
        }
      })
      .catch(() => setListError('Could not reach the server'))
      .finally(() => setListBusy(false))
  }

  return (
    <div className="detail">
      {/* Dark wide picture behind everything */}
      {data.backdrop_path && (
        <div className="detail-backdrop">
          <img src={`${IMG}/w1280${data.backdrop_path}`} alt="" />
        </div>
      )}

      <div className="detail-inner">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          ‹
        </button>

        {/* Poster on the left, info on the right */}
        <div className="detail-top">
          {data.poster_path && (
            <img
              className="detail-poster"
              src={`${IMG}/w500${data.poster_path}`}
              alt={title}
            />
          )}

          <div className="detail-info">
            <h1 className="detail-title">{title}</h1>
            <p className="detail-meta">
              {[year, length].filter(Boolean).join(' | ')} | ⭐{' '}
              {data.vote_average.toFixed(1)}
            </p>

            <div className="detail-genres">
              {data.genres.map((g) => (
                <span key={g.id} className="detail-genre">{g.name}</span>
              ))}
            </div>

            {data.tagline && (
              <p className="detail-tagline">{data.tagline}</p>
            )}
            <p className="detail-overview">{data.overview}</p>

            {/* Watchlist button */}
            <button
              type="button"
              className={inList ? 'watchlist-button saved' : 'watchlist-button'}
              onClick={toggleWatchlist}
              disabled={!listReady || listBusy}
            >
              {inList ? '✓ In watchlist' : '+ Add to watchlist'}
            </button>
            {listError && <p className="watchlist-error">{listError}</p>}
          </div>
        </div>

        {/* Trailer: big, under the poster and info */}
        {trailer && (
          <section className="detail-panel">
            <h2 className="detail-heading">Trailer</h2>
            <div className="detail-trailer">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Trailer"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {/* Cast: a card with a photo for each person */}
        <section className="detail-panel">
          <h2 className="detail-heading">Cast</h2>
          <div className="cast-grid">
            {cast.map((c) => (
              <div key={c.id} className="cast-card">
                {c.profile_path ? (
                  <img src={`${IMG}/w185${c.profile_path}`} alt={c.name} />
                ) : (
                  <div className="cast-empty">No photo</div>
                )}
                <p className="cast-name">{c.name}</p>
                <p className="cast-role">{c.character}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Detail