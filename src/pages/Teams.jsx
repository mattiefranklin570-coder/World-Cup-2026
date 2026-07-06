import React from 'react'
import './Teams.css'

const Teams = () => {
  const teams = [
    { name: 'Argentina', group: 'A', flag: '🇦🇷', coach: 'Lionel Scaloni' },
    { name: 'Poland', group: 'A', flag: '🇵🇱', coach: 'Fernando Santos' },
    { name: 'Mexico', group: 'A', flag: '🇲🇽', coach: 'Jaime Lozano' },
    { name: 'Saudi Arabia', group: 'A', flag: '🇸🇦', coach: 'Juan Antonio Pizzi' },
    { name: 'France', group: 'B', flag: '🇫🇷', coach: 'Didier Deschamps' },
    { name: 'Australia', group: 'B', flag: '🇦🇺', coach: 'Graham Arnold' },
    { name: 'Denmark', group: 'B', flag: '🇩🇰', coach: 'Kasper Hjulmand' },
    { name: 'Tunisia', group: 'B', flag: '🇹🇳', coach: 'Mondher Kebaier' },
    { name: 'Spain', group: 'C', flag: '🇪🇸', coach: 'Luis de la Fuente' },
    { name: 'Germany', group: 'C', flag: '🇩🇪', coach: 'Julian Nagelsmann' },
    { name: 'Costa Rica', group: 'C', flag: '🇨🇷', coach: 'Gustavo López' },
    { name: 'Japan', group: 'C', flag: '🇯🇵', coach: 'Hajime Moriyasu' },
  ]

  const groupedTeams = teams.reduce((acc, team) => {
    if (!acc[team.group]) acc[team.group] = []
    acc[team.group].push(team)
    return acc
  }, {})

  return (
    <div className="teams">
      <h1>Teams</h1>
      <p className="subtitle">32 Teams competing for glory in the FIFA World Cup 2026</p>
      
      {Object.keys(groupedTeams).sort().map(group => (
        <div key={group} className="group-section">
          <h2 className="group-title">Group {group}</h2>
          <div className="teams-grid">
            {groupedTeams[group].map(team => (
              <div key={team.name} className="team-card">
                <div className="team-flag-large">{team.flag}</div>
                <h3>{team.name}</h3>
                <div className="team-coach">Coach: {team.coach}</div>
                <button className="view-roster">View Roster</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Teams
