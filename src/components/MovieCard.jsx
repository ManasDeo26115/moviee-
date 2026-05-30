import { getMovieGenres, getPosterUrl } from '../services/tmdb'

function MovieCard({ movie, isFavorite, onMovieSelect, onFavoriteToggle }) {
  const genres = getMovieGenres(movie)
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'

  return (
    <article className="movie-card" onClick={() => onMovieSelect(movie)}>
      <button
        className={`favorite-button ${isFavorite ? 'favorite-active' : ''}`}
        type="button"
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        onClick={(event) => {
          event.stopPropagation()
          onFavoriteToggle(movie)
        }}
      >
        {isFavorite ? '♥' : '♡'}
      </button>

      <div className="poster-frame">
        <img src={getPosterUrl(movie.poster_path)} alt={`${movie.title} poster`} loading="lazy" />
        <div className="rating-badge">&#9733; {rating}</div>
      </div>

      <div className="movie-card-body">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span>{year}</span>
          <span>{genres[0] || 'Movie'}</span>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
