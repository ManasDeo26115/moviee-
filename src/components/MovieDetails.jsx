import { useEffect, useState } from 'react'
import {
  getBackdropUrl,
  getMovieDetails,
  getMovieGenres,
  getPosterUrl,
} from '../services/tmdb'

const languageNames = new Intl.DisplayNames(['en'], { type: 'language' })

function MovieDetails({ movie, isFavorite, onFavoriteToggle, onClose }) {
  const [details, setDetails] = useState(movie)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    const loadDetails = async () => {
      setLoading(true)
      setError('')

      try {
        const data = await getMovieDetails(movie.id)
        if (!ignore) {
          setDetails(data)
        }
      } catch {
        if (!ignore) {
          setDetails(movie)
          setError('Full movie details could not be loaded.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadDetails()

    return () => {
      ignore = true
    }
  }, [movie])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.classList.add('modal-open')
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const genres = getMovieGenres(details)
  const runtime = details.runtime ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : 'N/A'
  const language = details.original_language
    ? languageNames.of(details.original_language) || details.original_language.toUpperCase()
    : 'N/A'

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <article className="details-modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="close-button" type="button" aria-label="Close details" onClick={onClose}>
          &times;
        </button>

        <div
          className="details-hero"
          style={{ '--details-backdrop': `url(${getBackdropUrl(details.backdrop_path)})` }}
        >
          <div className="details-hero-content">
            <img className="details-poster" src={getPosterUrl(details.poster_path)} alt="" />
            <div>
              <p className="eyebrow">Movie details</p>
              <h2>{details.title}</h2>
              <div className="detail-pills">
                <span>&#9733; {details.vote_average ? details.vote_average.toFixed(1) : 'NR'}</span>
                <span>{details.release_date || 'TBA'}</span>
                <span>{runtime}</span>
              </div>
              <button
                className={`button modal-favorite ${isFavorite ? 'favorite-active' : ''}`}
                type="button"
                onClick={() => onFavoriteToggle(details)}
              >
                {isFavorite ? 'Saved to favorites' : 'Add to favorites'}
              </button>
            </div>
          </div>
        </div>

        <div className="details-body">
          {loading && <div className="inline-loader" aria-label="Loading movie details" />}
          {error && <p className="modal-warning">{error}</p>}

          <p className="overview">{details.overview || 'No overview is available for this movie.'}</p>

          <div className="details-stats">
            <div>
              <span>Genres</span>
              <strong>{genres.length ? genres.join(', ') : 'N/A'}</strong>
            </div>
            <div>
              <span>Language</span>
              <strong>{language}</strong>
            </div>
            <div>
              <span>Popularity</span>
              <strong>{details.popularity ? Math.round(details.popularity).toLocaleString() : 'N/A'}</strong>
            </div>
            <div>
              <span>Runtime</span>
              <strong>{runtime}</strong>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default MovieDetails
