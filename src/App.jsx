import { useEffect, useMemo, useState } from 'react'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import MovieDetails from './components/MovieDetails'
import MovieGrid from './components/MovieGrid'
import Navbar from './components/Navbar'
import Section from './components/Section'
import SkeletonGrid from './components/SkeletonGrid'
import StateMessage from './components/StateMessage'
import { useDebounce } from './hooks/useDebounce'
import {
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  searchMovies,
} from './services/tmdb'
import './App.css'

const FAVORITES_KEY = 'cineverse-favorites'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [trendingMovies, setTrendingMovies] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || []
    } catch {
      return []
    }
  })

  const debouncedQuery = useDebounce(searchQuery.trim(), 500)
  const heroMovie = trendingMovies[0]
  const isSearching = Boolean(debouncedQuery)

  const favoriteIds = useMemo(
    () => new Set(favorites.map((movie) => movie.id)),
    [favorites],
  )

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    const loadInitialMovies = async () => {
      setLoading(true)
      setError('')

      try {
        const [trending, popular, topRated] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
        ])

        setTrendingMovies(trending.results || [])
        setPopularMovies(popular.results || [])
        setTopRatedMovies(topRated.results || [])
      } catch (requestError) {
        setError(requestError.message || 'Unable to load movies right now.')
      } finally {
        setLoading(false)
      }
    }

    loadInitialMovies()
  }, [])

  useEffect(() => {
    if (!debouncedQuery) {
      return
    }

    let ignore = false

    const runSearch = async () => {
      setSearchLoading(true)
      setError('')

      try {
        const data = await searchMovies(debouncedQuery)
        if (!ignore) {
          setSearchResults(data.results || [])
        }
      } catch (requestError) {
        if (!ignore) {
          setSearchResults([])
          setError(requestError.message || 'Search failed. Please try again.')
        }
      } finally {
        if (!ignore) {
          setSearchLoading(false)
        }
      }
    }

    runSearch()

    return () => {
      ignore = true
    }
  }, [debouncedQuery])

  const toggleFavorite = (movie) => {
    setFavorites((currentFavorites) => {
      const isFavorite = currentFavorites.some((item) => item.id === movie.id)
      if (isFavorite) {
        return currentFavorites.filter((item) => item.id !== movie.id)
      }

      return [
        ...currentFavorites,
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          release_date: movie.release_date,
          vote_average: movie.vote_average,
          genre_ids: movie.genre_ids,
        },
      ]
    })
  }

  return (
    <div className="app-shell" id="top">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main>
        <section
          className="hero-section"
          style={
            heroMovie?.backdrop_path
              ? {
                  '--hero-image': `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`,
                }
              : undefined
          }
        >
          <div className="hero-content page-fade">
            <p className="eyebrow">Premium Movie Explorer</p>
            <h1>{heroMovie?.title || 'Discover cinema without the clutter'}</h1>
            <p className="hero-copy">
              Search TMDB instantly, browse curated charts, and open rich
              Netflix-style details with ratings, runtime, language, genres, and
              popularity.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                type="button"
                onClick={() => heroMovie && setSelectedMovie(heroMovie)}
                disabled={!heroMovie}
              >
                Watch details
              </button>
              <a className="button button-ghost" href="#gallery">
                Browse movies
              </a>
            </div>
          </div>
        </section>

        <div className="content-wrap" id="gallery">
          {error && <StateMessage type="error" title="Something went wrong" message={error} />}

          {isSearching ? (
            <Section
              kicker="Instant search"
              title={`Results for "${debouncedQuery}"`}
              subtitle="Search updates after a 500ms debounce to keep the interface fast."
            >
              {searchLoading ? (
                <SkeletonGrid count={10} />
              ) : searchResults.length > 0 ? (
                <MovieGrid
                  movies={searchResults}
                  favoriteIds={favoriteIds}
                  onMovieSelect={setSelectedMovie}
                  onFavoriteToggle={toggleFavorite}
                />
              ) : (
                <StateMessage
                  title="No movies found"
                  message="Try another title, actor, franchise, or spelling."
                />
              )}
            </Section>
          ) : loading ? (
            <>
              <Section kicker="Loading" title="Trending now">
                <SkeletonGrid count={10} />
              </Section>
              <Section kicker="Loading" title="Popular movies">
                <SkeletonGrid count={10} />
              </Section>
            </>
          ) : (
            <>
              <Section
                kicker="This week"
                title="Trending now"
                subtitle="The films people are talking about right now."
              >
                <MovieGrid
                  movies={trendingMovies}
                  favoriteIds={favoriteIds}
                  onMovieSelect={setSelectedMovie}
                  onFavoriteToggle={toggleFavorite}
                />
              </Section>

              {favorites.length > 0 && (
                <Section
                  kicker="Saved"
                  title="Your favorites"
                  subtitle="Stored locally in this browser."
                >
                  <MovieGrid
                    movies={favorites}
                    favoriteIds={favoriteIds}
                    onMovieSelect={setSelectedMovie}
                    onFavoriteToggle={toggleFavorite}
                  />
                </Section>
              )}

              <Section
                kicker="Audience heat"
                title="Popular movies"
                subtitle="High-demand titles with broad audience momentum."
              >
                <MovieGrid
                  movies={popularMovies}
                  favoriteIds={favoriteIds}
                  onMovieSelect={setSelectedMovie}
                  onFavoriteToggle={toggleFavorite}
                />
              </Section>

              <Section
                kicker="Critic-ready"
                title="Top rated movies"
                subtitle="Highly scored films for a more considered watchlist."
              >
                <MovieGrid
                  movies={topRatedMovies}
                  favoriteIds={favoriteIds}
                  onMovieSelect={setSelectedMovie}
                  onFavoriteToggle={toggleFavorite}
                />
              </Section>
            </>
          )}
        </div>
      </main>

      <Footer />
      <BackToTop />

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          isFavorite={favoriteIds.has(selectedMovie.id)}
          onFavoriteToggle={toggleFavorite}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  )
}

export default App
