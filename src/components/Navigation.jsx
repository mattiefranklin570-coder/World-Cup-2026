import React from 'react'
import { Link } from 'react-router-dom'
import './Navigation.css'

const Navigation = ({ darkMode, setDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">⚽</span>
          <span className="logo-text">World Cup 2026</span>
        </Link>

        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/schedule" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Schedule</Link>
          <Link to="/standings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Standings</Link>
          <Link to="/teams" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Teams</Link>
          <Link to="/venues" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Venues</Link>
          <Link to="/news" className="nav-link" onClick={() => setMobileMenuOpen(false)}>News</Link>
        </div>

        <div className="nav-controls">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
