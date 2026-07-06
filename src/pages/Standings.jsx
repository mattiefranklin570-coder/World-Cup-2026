import React, { useState } from 'react'
import './Standings.css'

const Standings = () => {
  const [selectedGroup, setSelectedGroup] = useState('A')

  const groups = {
    A: [
      { rank: 1, team: 'Argentina', played: 2, won: 2, drawn: 0, lost: 0, gf: 5, ga: 1, gd: 4, points: 6 },
      { rank: 2, team: 'Poland', played: 2, won: 1, drawn: 0, lost: 1, gf: 2, ga: 2, gd: 0, points: 3 },
      { rank: 3, team: 'Mexico', played: 2, won: 0, drawn: 1, lost: 1, gf: 1, ga: 3, gd: -2, points: 1 },
      { rank: 4, team: 'Saudi Arabia', played: 2, won: 0, drawn: 0, lost: 2, gf: 0, ga: 2, gd: -2, points: 0 },
    ],
    B: [
      { rank: 1, team: 'France', played: 2, won: 2, drawn: 0, lost: 0, gf: 6, ga: 1, gd: 5, points: 6 },
      { rank: 2, team: 'Australia', played: 2, won: 1, drawn: 0, lost: 1, gf: 3, ga: 3, gd: 0, points: 3 },
      { rank: 3, team: 'Denmark', played: 2, won: 0, drawn: 1, lost: 1, gf: 2, ga: 4, gd: -2, points: 1 },
      { rank: 4, team: 'Tunisia', played: 2, won: 0, drawn: 0, lost: 2, gf: 1, ga: 4, gd: -3, points: 0 },
    ],
    C: [
      { rank: 1, team: 'Spain', played: 2, won: 2, drawn: 0, lost: 0, gf: 7, ga: 0, gd: 7, points: 6 },
      { rank: 2, team: 'Germany', played: 2, won: 1, drawn: 0, lost: 1, gf: 4, ga: 2, gd: 2, points: 3 },
      { rank: 3, team: 'Costa Rica', played: 2, won: 1, drawn: 0, lost: 1, gf: 2, ga: 4, gd: -2, points: 3 },
      { rank: 4, team: 'Japan', played: 2, won: 0, drawn: 0, lost: 2, gf: 1, ga: 8, gd: -7, points: 0 },
    ],
  }

  const getStandings = () => groups[selectedGroup] || []

  return (
    <div className="standings">
      <h1>Tournament Standings</h1>
      
      <div className="group-selector">
        {Object.keys(groups).map(group => (
          <button key={group} className={`group-btn ${selectedGroup === group ? 'active' : ''}`} onClick={() => setSelectedGroup(group)}>
            Group {group}
          </button>
        ))}
      </div>

      <div className="standings-table-container">
        <table className="standings-table">
          <thead>
            <tr>
              <th>Rank</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {getStandings().map(entry => (
              <tr key={entry.rank}>
                <td className="rank-cell">{entry.rank}</td>
                <td><span>🏳️</span> {entry.team}</td>
                <td>{entry.played}</td>
                <td className="stat-green">{entry.won}</td>
                <td>{entry.drawn}</td>
                <td className="stat-red">{entry.lost}</td>
                <td>{entry.gf}</td>
                <td>{entry.ga}</td>
                <td className={entry.gd > 0 ? 'stat-green' : entry.gd < 0 ? 'stat-red' : ''}>{entry.gd > 0 ? '+' : ''}{entry.gd}</td>
                <td className="points-cell">{entry.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Standings
