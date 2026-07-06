import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About</h3>
          <p>FIFA World Cup 2026 - The official website for the most prestigious football tournament in the world.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Schedule</a></li>
            <li><a href="#">Standings</a></li>
            <li><a href="#">Teams</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#">𝕏</a>
            <a href="#">f</a>
            <a href="#">📷</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} FIFA World Cup 2026. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
