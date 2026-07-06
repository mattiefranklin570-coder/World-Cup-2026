import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>FIFA World Cup 2026</h1>
          <p>The 23rd FIFA World Cup coming to North America</p>
          <p className="hero-dates">June 12 - July 12, 2026</p>
          <div className="hero-buttons">
            <Link to="/schedule" className="btn btn-primary">View Schedule</Link>
            <Link to="/teams" className="btn btn-secondary">Explore Teams</Link>
          </div>
        </div>
        <div className="hero-image"><div className="trophy">🏆</div></div>
      </section>

      <section className="highlights">
        <h2>Tournament Highlights</h2>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="card-icon">🌍</div>
            <h3>32 Teams</h3>
            <p>The best national teams compete for global glory</p>
          </div>
          <div className="highlight-card">
            <div className="card-icon">🏟️</div>
            <h3>12 Venues</h3>
            <p>Matches across stunning stadiums in USA, Canada, and Mexico</p>
          </div>
          <div className="highlight-card">
            <div className="card-icon">⚽</div>
            <h3>64 Matches</h3>
            <p>Thrilling group stage and knockout rounds</p>
          </div>
          <div className="highlight-card">
            <div className="card-icon">📊</div>
            <h3>Live Stats</h3>
            <p>Real-time scores, standings, and player statistics</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
