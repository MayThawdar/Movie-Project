import { Link } from 'react-router'

// Base address for TMDB poster images (342 pixels wide)
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w342'

// A card shows one movie or one series. The data comes in as a "prop".
function MovieCard({ item,type }) {
  // Movies use "title", series use "name". Take whichever exists.
  const title = item.title || item.name

  // Movies use "release_date", series use "first_air_date"
  const date = item.release_date || item.first_air_date

  // "2024-05-17" -> "2024". If there is no date, show nothing.
  const year = date ? date.slice(0, 4) : ''

  // Round the rating to 1 decimal, for example 7.8
  const rating = item.vote_average.toFixed(1)

  // Some items have no poster, so we check first
  let poster
  if (item.poster_path) {
    poster = (
      <img src={IMAGE_BASE + item.poster_path} alt={title} width="160" />
    )
  } else {
    poster = <p>No poster</p>
  }

  return (
    <Link to={`/${type}/${item.id}`} className="movie-card">
      {poster}
      <h3>{title}</h3>
      <p>
        {year} | Rating: {rating}
      </p>
    </Link>
  )
}

export default MovieCard