import MovieCard from './MovieCard'

function MovieGrid({ movies, favoriteIds, onMovieSelect, onFavoriteToggle }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.has(movie.id)}
          onMovieSelect={onMovieSelect}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </div>
  )
}

export default MovieGrid
