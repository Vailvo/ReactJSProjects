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
                            <p><strong>Species:</strong> {pokemon.species}</p>
                            <p><strong>Types:</strong> {pokemon.types?.join(', ')}</p>
                            <p><strong>Base Experience:</strong> {pokemon.experience}</p>
                            <p><strong>Weight:</strong> {(pokemon.weight / 10).toFixed(1)} kg</p>
                            <p>
                                <strong>HP:</strong> {pokemon.hp} |{' '}
                                <strong>Attack:</strong> {pokemon.attack} |{' '}
                                <strong>Defense:</strong> {pokemon.defense}
                            </p>
                            <div>
                                <strong>Moves:</strong>
                                <ul>
                                    {pokemon.moves?.map((move) => (
                                        <li key={move}>{move}</li>
                                    ))}
                                </ul>
                            </div>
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