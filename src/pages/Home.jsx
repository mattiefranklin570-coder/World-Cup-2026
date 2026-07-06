import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-title-wrapper">
            <h1 className="hero-title">FIFA WORLD CUP</h1>
            <h2 className="hero-subtitle">2026</h2>
          </div>
          <p className="hero-tagline">THE ULTIMATE TOURNAMENT</p>
          <p className="hero-dates">JUNE 12 - JULY 12, 2026</p>
          <div className="hero-buttons">
            <Link to="/schedule" className="btn btn-primary">
              ▶ START GAME
            </Link>
            <Link to="/teams" className="btn btn-secondary">
              📋 SELECT TEAM
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="trophy-container">
            <div className="trophy">🏆</div>
            <div className="trophy-glow"></div>
          </div>
          <div className="particles"></div>
        </div>
      </section>

      <section className="highlights">
        <div className="section-header">
          <h2>⚡ TOURNAMENT STATS</h2>
          <div className="header-line"></div>
        </div>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="card-icon">🌍</div>
            <div className="card-content">
              <h3>32 TEAMS</h3>
              <p>Global competition for the ultimate glory</p>
            </div>
            <div className="card-border"></div>
          </div>
          <div className="highlight-card">
            <div className="card-icon">🏟️</div>
            <div className="card-content">
              <h3>12 VENUES</h3>
              <p>Elite stadiums across three nations</p>
            </div>
            <div className="card-border"></div>
          </div>
          <div className="highlight-card">
            <div className="card-icon">⚽</div>
            <div className="card-content">
              <h3>64 MATCHES</h3>
              <p>Thrilling group stage & knockouts</p>
            </div>
            <div className="card-border"></div>
          </div>
          <div className="highlight-card">
            <div className="card-icon">📊</div>
            <div className="card-content">
              <h3>LIVE STATS</h3>
              <p>Real-time scores & analytics</p>
            </div>
            <div className="card-border"></div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-header">
          <h2>🎮 GAME FEATURES</h2>
          <div className="header-line"></div>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon">🔴</span>
            <h4>LIVE MATCHES</h4>
            <p>Watch real-time action</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⭐</span>
            <h4>PLAYER STATS</h4>
            <p>Track performance metrics</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎖️</span>
            <h4>ACHIEVEMENTS</h4>
            <p>Unlock special badges</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🏅</span>
            <h4>LEADERBOARDS</h4>
            <p>Compete globally</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
