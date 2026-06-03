import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M16 2L4 8v8c0 7.2 5.1 13.9 12 15.5C23 29.9 28 23.2 28 16V8L16 2z"
                stroke="currentColor"
                strokeWidth="2"
                fill="url(#shield-gradient)"
              />
              <path
                d="M12 16l3 3 6-7"
                stroke="var(--navy-900)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="shield-gradient" x1="4" y1="2" x2="28" y2="26">
                  <stop stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="navbar__name">Rakshak</span>
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="nav-menu"
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
        >
          <NavLink to="/" end className="navbar__link" onClick={closeMenu}>
            Home
          </NavLink>
          <a href="/#features" className="navbar__link" onClick={closeMenu}>
            Features
          </a>
          <a href="/#about" className="navbar__link" onClick={closeMenu}>
            About
          </a>
          <div className="navbar__actions">
            <Link to="/login" className="navbar__btn navbar__btn--ghost" onClick={closeMenu}>
              Log in
            </Link>
            <Link to="/register" className="navbar__btn navbar__btn--primary" onClick={closeMenu}>
              Get started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
