import React from 'react'
import './Venues.css'

const Venues = () => {
  const venues = [
    { name: 'MetLife Stadium', city: 'New Jersey', country: 'USA', capacity: 82500, image: '🏟️' },
    { name: 'SoFi Stadium', city: 'Inglewood', country: 'USA', capacity: 70240, image: '🏟️' },
    { name: 'Levi\'s Stadium', city: 'Santa Clara', country: 'USA', capacity: 68500, image: '🏟️' },
    { name: 'Allegiant Stadium', city: 'Las Vegas', country: 'USA', capacity: 61000, image: '🏟️' },
    { name: 'Mercedes-Benz Stadium', city: 'Atlanta', country: 'USA', capacity: 71000, image: '🏟️' },
    { name: 'NRG Stadium', city: 'Houston', country: 'USA', capacity: 72220, image: '🏟️' },
    { name: 'AT&T Stadium', city: 'Arlington', country: 'USA', capacity: 80000, image: '🏟️' },
    { name: 'Estadio Azteca', city: 'Mexico City', country: 'Mexico', capacity: 87523, image: '🏟️' },
    { name: 'BBVA Stadium', city: 'Monterrey', country: 'Mexico', capacity: 72370, image: '🏟️' },
    { name: 'Estadio Akron', city: 'Guadalajara', country: 'Mexico', capacity: 46547, image: '🏟️' },
    { name: 'BMO Field', city: 'Toronto', country: 'Canada', capacity: 45100, image: '🏟️' },
    { name: 'BC Place', city: 'Vancouver', country: 'Canada', capacity: 54500, image: '🏟️' },
  ]

  return (
    <div className="venues">
      <h1>Tournament Venues</h1>
      <p className="subtitle">12 World-Class Stadiums across USA, Mexico, and Canada</p>
      
      <div className="venues-grid">
        {venues.map((venue, index) => (
          <div key={index} className="venue-card">
            <div className="venue-image">{venue.image}</div>
            <div className="venue-info">
              <h3 className="venue-name">{venue.name}</h3>
              <div className="venue-location">📍 {venue.city}, {venue.country}</div>
              <div className="venue-capacity">👥 {venue.capacity.toLocaleString()} capacity</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Venues
