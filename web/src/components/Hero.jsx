import {Link} from 'react-router'

function Hero({ movie, type }) {
  // If there is no movie yet, show nothing
  // If there is no movie, or it has no wide image, show nothing
  if (!movie || !movie.backdrop_path) {
    return null
  }

  // Movies use "title", TV series use "name"
  const title = movie.title || movie.name

  // Full address of the wide background image
    const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`

  // Keep one decimal place, for example 7.8
  const rating = movie.vote_average.toFixed(1)

  return (
    <section className="hero">
      <img
        className="hero-image"
        src={backdropUrl}
        alt={title}
      />
      <div className="hero-content">
        <h2 className="hero-title">{title}</h2>
        <p className="hero-rating">⭐ {rating}</p>
        <p className="hero-overview">{movie.overview}</p>
        <Link to={`/${type}/${movie.id}`} className="hero-button">
          View details
        </Link>
      </div>
    </section>
  )
}

export default Hero