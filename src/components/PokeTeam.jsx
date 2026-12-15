import React from 'react'
// Renders the 6-slot Pokemon team grid, displays each filled slot with its sprite and
// release button, or an Empty slot with an add button
const PokeTeam = ({ team, handleRemove, handleAdd }) => {
  return (
    <div className="team-grid">
      {team.map((pokemon, index) => (
        <div key={index} className="team-slot">
          {pokemon ? (
            <>
              <h2>{pokemon.name}</h2>
              <img src={pokemon.sprite} alt={pokemon.name} />
              <button onClick={() => handleRemove(index)}>Release</button>
            </>
          ) : (
            <>
              <h2>Empty Slot</h2>
              <button onClick={() => handleAdd(index)}>Add to Team</button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default PokeTeam