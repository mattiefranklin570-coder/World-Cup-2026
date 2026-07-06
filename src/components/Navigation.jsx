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
          <span className="logo-text">WORLD CUP 2026</span>
          <span className="logo-accent">|GAME|</span>
        </Link>

        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">🏠</span> HOME
          </Link>
          <Link to="/schedule" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">📅</span> SCHEDULE
          </Link>
          <Link to="/standings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">📊</span> STANDINGS
          </Link>
          <Link to="/teams" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">👥</span> TEAMS
          </Link>
          <Link to="/venues" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">🏟️</span> VENUES
          </Link>
          <Link to="/news" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="nav-icon">📰</span> NEWS
          </Link>
        </div>

        <div className="nav-controls">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle Theme">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button 
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
