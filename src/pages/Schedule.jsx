import React, { useState } from 'react'
import './Schedule.css'

const Schedule = () => {
  const [selectedPhase, setSelectedPhase] = useState('group')

  const matches = {
    group: [
      { id: 1, date: '2026-06-12', time: '18:00', team1: 'USA', team2: 'Mexico', venue: 'SoFi Stadium' },
      { id: 2, date: '2026-06-12', time: '20:00', team1: 'England', team2: 'Iran', venue: 'Khalifa Stadium' },
      { id: 3, date: '2026-06-13', time: '16:00', team1: 'Germany', team2: 'Japan', venue: 'Levi Stadium' },
      { id: 4, date: '2026-06-13', time: '18:00', team1: 'France', team2: 'Australia', venue: 'Levi Stadium' },
      { id: 5, date: '2026-06-14', time: '16:00', team1: 'Spain', team2: 'Costa Rica', venue: 'Allegiant Stadium' },
      { id: 6, date: '2026-06-14', time: '18:00', team1: 'Brazil', team2: 'Serbia', venue: 'MetLife Stadium' },
    ],
    knockout: [
      { id: 13, date: '2026-07-04', time: '16:00', team1: 'TBD', team2: 'TBD', venue: 'MetLife Stadium', stage: 'Round of 16' },
      { id: 14, date: '2026-07-05', time: '16:00', team1: 'TBD', team2: 'TBD', venue: 'SoFi Stadium', stage: 'Round of 16' },
    ],
    finals: [
      { id: 61, date: '2026-07-12', time: '16:00', team1: 'TBD', team2: 'TBD', venue: 'MetLife Stadium', stage: 'FINAL' },
    ],
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  const getMatches = () => matches[selectedPhase] || []

  return (
    <div className="schedule">
      <div className="section-header">
        <h1>📅 MATCH SCHEDULE</h1>
        <div className="header-line"></div>
      </div>
      
      <div className="phase-selector">
        <button className={`phase-btn ${selectedPhase === 'group' ? 'active' : ''}`} onClick={() => setSelectedPhase('group')}>
          GROUP STAGE
        </button>
        <button className={`phase-btn ${selectedPhase === 'knockout' ? 'active' : ''}`} onClick={() => setSelectedPhase('knockout')}>
          KNOCKOUT
        </button>
        <button className={`phase-btn ${selectedPhase === 'finals' ? 'active' : ''}`} onClick={() => setSelectedPhase('finals')}>
          FINALS
        </button>
      </div>

      <div className="matches-container">
        {getMatches().map(match => (
          <div key={match.id} className="match-card">
            <div className="match-stage-badge">{match.stage || 'GROUP'}</div>
            <div className="match-info">
              <div className="match-date">{formatDate(match.date)}</div>
              <div className="match-time">⏰ {match.time}</div>
            </div>
            <div className="match-teams">
              <div className="team">
                <span className="team-flag">🏳️</span>
                <span className="team-name">{match.team1}</span>
              </div>
              <div className="vs">VS</div>
              <div className="team">
                <span className="team-flag">🏳️</span>
                <span className="team-name">{match.team2}</span>
              </div>
            </div>
            <div className="match-venue">📍 {match.venue}</div>
            <div className="match-action">WATCH</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Schedule
