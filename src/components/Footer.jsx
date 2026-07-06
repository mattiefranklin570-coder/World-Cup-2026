import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      
      <div className="footer-content">
        <div className="footer-section">
          <h3>⚽ ABOUT</h3>
          <p>FIFA World Cup 2026 - The ultimate gaming experience for the world's greatest tournament.</p>
        </div>
        
        <div className="footer-section">
          <h3>🎮 FEATURES</h3>
          <ul>
            <li><a href="#">Live Schedule</a></li>
            <li><a href="#">Rankings</a></li>
            <li><a href="#">Teams & Squads</a></li>
            <li><a href="#">Venues</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>🌐 FOLLOW US</h3>
          <div className="social-links">
            <a href="#" className="social-link">𝕏</a>
            <a href="#" className="social-link">f</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">▶</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} FIFA World Cup 2026 | Powered by Gaming Engine</p>
        <p className="footer-credit">Design & Development</p>
      </div>
    </footer>
  )
}

export default Footer
