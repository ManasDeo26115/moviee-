const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const HAS_TMDB_KEY =
  API_KEY &&
  API_KEY !== 'your_tmdb_api_key_here' &&
  !API_KEY.toLowerCase().includes('your_') &&
  API_KEY.length > 24

export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original'

export const GENRES = {
  12: 'Adventure',
  14: 'Fantasy',
  16: 'Animation',
  18: 'Drama',
  27: 'Horror',
  28: 'Action',
  35: 'Comedy',
  36: 'History',
  37: 'Western',
  53: 'Thriller',
  80: 'Crime',
  99: 'Documentary',
  878: 'Sci-Fi',
  9648: 'Mystery',
  10402: 'Music',
  10749: 'Romance',
  10751: 'Family',
  10752: 'War',
  10770: 'TV Movie',
}

const DEMO_MOVIES = [
  {
    id: 27205,
    title: 'Inception',
    overview:
      'A skilled thief enters dreams to steal secrets, then faces one last job that could give him his life back.',
    release_date: '2010-07-15',
    vote_average: 8.4,
    vote_count: 37000,
    popularity: 124,
    runtime: 148,
    original_language: 'en',
    genre_ids: [28, 878, 12],
    genres: [{ name: 'Action' }, { name: 'Sci-Fi' }, { name: 'Adventure' }],
    poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
  },
  {
    id: 157336,
    title: 'Interstellar',
    overview:
      'Explorers travel through a wormhole in space in an attempt to ensure humanity can survive.',
    release_date: '2014-11-05',
    vote_average: 8.5,
    vote_count: 36000,
    popularity: 152,
    runtime: 169,
    original_language: 'en',
    genre_ids: [12, 18, 878],
    genres: [{ name: 'Adventure' }, { name: 'Drama' }, { name: 'Sci-Fi' }],
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_path: '/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
  },
  {
    id: 603,
    title: 'The Matrix',
    overview:
      'A hacker discovers reality is a simulation and joins a rebellion against its controllers.',
    release_date: '1999-03-31',
    vote_average: 8.2,
    vote_count: 26000,
    popularity: 98,
    runtime: 136,
    original_language: 'en',
    genre_ids: [28, 878],
    genres: [{ name: 'Action' }, { name: 'Sci-Fi' }],
    poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    backdrop_path: '/icmmSD4vTTDKOq2vvdulafOGw93.jpg',
  },
  {
    id: 155,
    title: 'The Dark Knight',
    overview:
      'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.',
    release_date: '2008-07-16',
    vote_average: 8.5,
    vote_count: 33000,
    popularity: 118,
    runtime: 152,
    original_language: 'en',
    genre_ids: [18, 28, 80],
    genres: [{ name: 'Drama' }, { name: 'Action' }, { name: 'Crime' }],
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_path: '/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',
  },
  {
    id: 299534,
    title: 'Avengers: Endgame',
    overview:
      'The Avengers assemble for one final stand to reverse the devastation caused by Thanos.',
    release_date: '2019-04-24',
    vote_average: 8.2,
    vote_count: 26000,
    popularity: 140,
    runtime: 181,
    original_language: 'en',
    genre_ids: [12, 878, 28],
    genres: [{ name: 'Adventure' }, { name: 'Sci-Fi' }, { name: 'Action' }],
    poster_path: '/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop_path: '/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
  },
  {
    id: 550,
    title: 'Fight Club',
    overview:
      'An office worker and a soap maker form an underground club that becomes something far more dangerous.',
    release_date: '1999-10-15',
    vote_average: 8.4,
    vote_count: 29000,
    popularity: 86,
    runtime: 139,
    original_language: 'en',
    genre_ids: [18],
    genres: [{ name: 'Drama' }],
    poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    backdrop_path: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg',
  },
  {
    id: 680,
    title: 'Pulp Fiction',
    overview:
      'Intersecting stories of crime, loyalty, and chaos unfold across Los Angeles.',
    release_date: '1994-09-10',
    vote_average: 8.5,
    vote_count: 28000,
    popularity: 91,
    runtime: 154,
    original_language: 'en',
    genre_ids: [53, 80],
    genres: [{ name: 'Thriller' }, { name: 'Crime' }],
    poster_path: '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop_path: '/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
  },
  {
    id: 496243,
    title: 'Parasite',
    overview:
      'A poor family infiltrates a wealthy household, setting off a sharp class thriller.',
    release_date: '2019-05-30',
    vote_average: 8.5,
    vote_count: 19000,
    popularity: 79,
    runtime: 133,
    original_language: 'ko',
    genre_ids: [35, 53, 18],
    genres: [{ name: 'Comedy' }, { name: 'Thriller' }, { name: 'Drama' }],
    poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    backdrop_path: '/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg',
  },
  {
    id: 118340,
    title: 'Guardians of the Galaxy',
    overview:
      'A group of unlikely outlaws must work together to stop a cosmic threat.',
    release_date: '2014-07-30',
    vote_average: 7.9,
    vote_count: 28000,
    popularity: 104,
    runtime: 121,
    original_language: 'en',
    genre_ids: [28, 878, 12],
    genres: [{ name: 'Action' }, { name: 'Sci-Fi' }, { name: 'Adventure' }],
    poster_path: '/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg',
    backdrop_path: '/uLtVbjvS1O7gXL8lUOwsFOH4man.jpg',
  },
  {
    id: 324857,
    title: 'Spider-Man: Into the Spider-Verse',
    overview:
      'Miles Morales becomes Spider-Man and teams with spider-heroes from across the multiverse.',
    release_date: '2018-12-06',
    vote_average: 8.4,
    vote_count: 16000,
    popularity: 116,
    runtime: 117,
    original_language: 'en',
    genre_ids: [16, 28, 12],
    genres: [{ name: 'Animation' }, { name: 'Action' }, { name: 'Adventure' }],
    poster_path: '/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
    backdrop_path: '/uUiId6cG32JSRI6RyBQSvQtLjz2.jpg',
  },
]

const demoResponse = (movies = DEMO_MOVIES) => ({
  page: 1,
  results: movies,
  total_pages: 1,
  total_results: movies.length,
})

const getDemoMovies = (sortBy) => {
  const movies = [...DEMO_MOVIES]

  if (sortBy === 'popular') {
    return movies.sort((a, b) => b.popularity - a.popularity)
  }

  if (sortBy === 'topRated') {
    return movies.sort((a, b) => b.vote_average - a.vote_average)
  }

  return movies
}

const buildUrl = (endpoint, params = {}) => {
  if (!HAS_TMDB_KEY) {
    throw new Error('Missing VITE_TMDB_API_KEY. Add it to your .env file.')
  }

  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', 'en-US')

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  return url.toString()
}

export const fetchFromTmdb = async (endpoint, params) => {
  const response = await fetch(buildUrl(endpoint, params))

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}.`)
  }

  return response.json()
}

const fetchOrDemo = async (endpoint, params, fallbackMovies) => {
  if (!HAS_TMDB_KEY) {
    return demoResponse(fallbackMovies)
  }

  try {
    return await fetchFromTmdb(endpoint, params)
  } catch {
    return demoResponse(fallbackMovies)
  }
}

export const getTrendingMovies = () =>
  fetchOrDemo('/trending/movie/week', undefined, getDemoMovies())

export const getPopularMovies = () =>
  fetchOrDemo('/movie/popular', { page: 1 }, getDemoMovies('popular'))

export const getTopRatedMovies = () =>
  fetchOrDemo('/movie/top_rated', { page: 1 }, getDemoMovies('topRated'))

export const searchMovies = async (query) => {
  const normalizedQuery = query.toLowerCase()
  const fallbackMovies = DEMO_MOVIES.filter((movie) => {
    const genres = getMovieGenres(movie).join(' ').toLowerCase()
    return (
      movie.title.toLowerCase().includes(normalizedQuery) ||
      movie.overview.toLowerCase().includes(normalizedQuery) ||
      genres.includes(normalizedQuery)
    )
  })

  return fetchOrDemo('/search/movie', {
    query,
    include_adult: false,
    page: 1,
  }, fallbackMovies)
}

export const getMovieDetails = async (movieId) => {
  if (!HAS_TMDB_KEY) {
    return DEMO_MOVIES.find((movie) => movie.id === movieId) || DEMO_MOVIES[0]
  }

  try {
    return await fetchFromTmdb(`/movie/${movieId}`)
  } catch {
    return DEMO_MOVIES.find((movie) => movie.id === movieId) || DEMO_MOVIES[0]
  }
}

export const getPosterUrl = (path) =>
  path ? `${IMAGE_BASE}${path}` : 'https://placehold.co/500x750/111827/9CA3AF?text=No+Poster'

export const getBackdropUrl = (path) =>
  path ? `${BACKDROP_BASE}${path}` : 'https://placehold.co/1600x900/0B0F19/9CA3AF?text=CineVerse'

export const getMovieGenres = (movie) => {
  if (movie.genres?.length) {
    return movie.genres.map((genre) => genre.name)
  }

  return (movie.genre_ids || []).map((id) => GENRES[id]).filter(Boolean)
}
