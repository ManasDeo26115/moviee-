# CineVerse Movie Explorer

A premium React movie explorer built with Vite, React, and the TMDB API. It includes debounced instant search, trending/popular/top-rated sections, responsive movie cards, a cinematic details modal, loading skeletons, errors, empty states, and localStorage favorites.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

3. Add your TMDB API key:

```bash
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

4. Start the app:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Folder Structure

```text
src/
  components/
    BackToTop.jsx
    Footer.jsx
    MovieCard.jsx
    MovieDetails.jsx
    MovieGrid.jsx
    Navbar.jsx
    Section.jsx
    SkeletonGrid.jsx
    StateMessage.jsx
  hooks/
    useDebounce.js
  services/
    tmdb.js
  App.css
  App.jsx
  index.css
  main.jsx
```

## Environment Variables

`VITE_TMDB_API_KEY` is required. Get an API key from your TMDB account dashboard.

`VITE_TMDB_BASE_URL` is optional and defaults to `https://api.themoviedb.org/3`.
