import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import MovieCard from './components/MovieCard'
import Hero from './components/Hero'
import Header from './components/Header'
import Pagination from './components/Pagination'
import { MOODS } from './moods'

const API = 'http://localhost:8000'
const ANIMATION_ID = '16' // TMDB genre id for Animation (same for movie and tv)

function App() {
  // Read and change the part of the URL after "?"
  const [searchParams, setSearchParams] = useSearchParams()

  // type comes from the URL. /?type=tv means Series, anything else means Movies.
  const type = searchParams.get('type') === 'tv' ? 'tv' : 'movie'

  // page comes from the URL. For /?page=3 it is 3. If missing, use 1.
  const page = Number(searchParams.get('page')) || 1

  // search comes from the URL. For /?q=batman it is 'batman'. If missing, ''.
  const search = searchParams.get('q') || ''

  // input = what is typed in the box. It starts with the URL's search text,
  // so the box is not empty when we come back from a Detail page.
  const [input, setInput] = useState(search)

  // genres = the list of genre chips. genre = the chosen genre id ('' = all)
  const [genres, setGenres] = useState([])
  // genre comes from the URL. For /?genre=16 it is '16'. If missing, ''.
  const genre = searchParams.get('genre') || ''

  // mood comes from the URL. For /?mood=Happy it is 'Happy'. If missing, ''.
  const mood = searchParams.get('mood') || ''

  // If we come back with a mood in the URL, open the mood row from the start
  const [showMoods, setShowMoods] = useState(mood !== '')

  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  // totalPages = how many pages TMDB has
  const [totalPages, setTotalPages] = useState(1)

  // Change one or more URL values at the same time.
  // Example: updateParams({ type: 'tv', page: 1 })
  function updateParams(changes) {
    // Make a copy of the current URL parameters
    const params = new URLSearchParams(searchParams)

    // Write every change into the copy
    Object.entries(changes).forEach(([key, value]) => {
      if (value === '') {
        // Empty value: remove it from the URL, so we do not get "?genre="
        params.delete(key)
      } else {
        params.set(key, value)
      }
    })

    // Update the URL once. "replace" means no extra history entry.
    setSearchParams(params, { replace: true })
  }

  // Change only the page number
  function setPage(newPage) {
    updateParams({ page: newPage })
  }

  // Load the genre list. Runs when the page opens and when type changes.
  useEffect(() => {
    fetch(`${API}/genres.php?type=${type}`)
      .then((response) => response.json())
      .then((data) => setGenres(data.genres || []))
      .catch(() => setGenres([]))
  }, [type])

  // If a mood is chosen, use its genre IDs for this type. Otherwise use the chip genre.
  const activeMood = MOODS.find((m) => m.name === mood)
  const genreParam = activeMood ? activeMood[type] : genre

  // Load the movies or series
  useEffect(() => {
    setLoading(true)
    setError('')

    let url
    if (search) {
      url = `${API}/search.php?type=${type}&q=${encodeURIComponent(search)}&page=${page}`
    } else {
      url = `${API}/trending.php?type=${type}&genre=${encodeURIComponent(genreParam)}&page=${page}`
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
          setItems([])
          setTotalPages(1)
        } else {
          setItems(data.results)
          setTotalPages(data.total_pages || 1)
        }
      })
      .catch(() => {
        setError('Cannot reach PHP server')
        setItems([])
      })
      .finally(() => setLoading(false))
  }, [type, search, genreParam, page])

    function changeType(newType) {
      setShowMoods(false)
      updateParams({ type: newType, genre: '', mood: '', page: 1 })
    }

    function chooseAnimation() {
      setShowMoods(false)
      updateParams({ type: 'movie', genre: ANIMATION_ID, mood: '', page: 1 })
    }

    function toggleMoods() {
    if (showMoods) {
      // Closing: forget the mood
      setShowMoods(false)
      updateParams({ mood: '', page: 1 })
    } else {
      // Opening: forget the genre
      setShowMoods(true)
      updateParams({ genre: '', page: 1 })
    }
  }

    function handleSubmit(event) {
      event.preventDefault()
      // Put the search text in the URL and go to page 1
      updateParams({ q: input.trim(), page: 1 })
    }
    function clearSearch() {
      setInput('')
      // Empty value removes "q" from the URL
      updateParams({ q: '', page: 1 })
    }

  const label = type === 'movie' ? 'Movies' : 'Series'

  // Find the name of the chosen genre, for the heading
  const chosen = genres.find((g) => String(g.id) === genre)

  let heading
  if (search) {
    heading = `Results for "${search}"`
  } else if (mood) {
    heading = `${mood} ${label}`
  } else if (chosen) {
    heading = `${chosen.name} ${label}`
  } else {
    heading = `Popular ${label}`
  }

  return (
    <div>
      <Header
        type={type}
        changeType={changeType}
        isAnimation={type === 'movie' && genre === ANIMATION_ID}
        chooseAnimation={chooseAnimation}
        showMoods={showMoods}
        toggleMoods={toggleMoods}
        input={input}
        setInput={setInput}
        handleSubmit={handleSubmit}
        search={search}
        clearSearch={clearSearch}
      />

      {/* Show the first title as the featured one */}
      {!search && !loading && (
        <Hero movie={items[0]} type={type} />
      )}

      {!search && showMoods && (
        <>
          <div className="chips">
            <button
              className={type === 'movie' ? 'chip active' : 'chip'}
              onClick={() => updateParams({ type: 'movie', page: 1 })}
            >
              Movies
            </button>
            <button
              className={type === 'tv' ? 'chip active' : 'chip'}
              onClick={() => updateParams({ type: 'tv', page: 1 })}
            >
              Series
            </button>
          </div>
          <div className="chips">
            {MOODS.map((m) => (
              <button
                key={m.name}
                className={mood === m.name ? 'chip active' : 'chip'}
                onClick={() => updateParams({ mood: m.name, page: 1 })}
              >
                {m.name}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Genre chips. Hidden while searching or while the Mood row is open. */}
      {!search && !showMoods && (
        <div className="chips">
          <button
            className={genre === '' ? 'chip active' : 'chip'}
            onClick={() => updateParams({ genre: '', page: 1 })}
          >
            All
          </button>
          {genres.map((g) => (
            <button
              key={g.id}
              className={genre === String(g.id) ? 'chip active' : 'chip'}
              onClick={() => updateParams({ genre: String(g.id), page: 1 })}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}
      <h1>{heading}</h1>
      {loading && <p className="status">Loading...</p>}
      {error && <p className="status">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="status">No results found.</p>
      )}

      <div className="movie-list">
        {items.map((item) => (
          <MovieCard key={item.id} item={item} type={type} />
        ))}
      </div>

      {!error && (
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      )}
    </div>
  )
}

export default App