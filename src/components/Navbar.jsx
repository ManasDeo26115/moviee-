import { useEffect, useState } from 'react'

function Navbar({ searchQuery, onSearchChange }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <a className="brand" href="#top" aria-label="CineVerse home">
        <span className="brand-mark">C</span>
        <span>CineVerse</span>
      </a>

      <button
        className="icon-button menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} aria-label="Primary">
        <a href="#gallery" onClick={() => setMenuOpen(false)}>
          Trending
        </a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>
          Popular
        </a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>
          Top rated
        </a>
      </nav>

      <label className="search-shell">
        <span className="search-icon" aria-hidden="true">
          &#128269;
        </span>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search movies..."
          aria-label="Search movies"
        />
      </label>
    </header>
  )
}

export default Navbar
