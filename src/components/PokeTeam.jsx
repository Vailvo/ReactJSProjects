// Team mapping to iterate over intialized team array and display each pokemon in the team
// Component intergrates with usePokeTeam custom hook to manage team state and updates
import React from 'react'
import usePokeTeam from '../utils/usePokeTeam.js'
const PokeTeam = ({team, handleRemove, handleAdd}) => {
    console.log(team)
    return ([...team].filter(Boolean).map((pokemon, index) => (
     <>  
    <div className="pokemon-card">
                <h3>{pokemon?.name}</h3>
                <img src={pokemon?.image} alt={pokemon?.name} />
                <button onClick={() => {handleRemove(index)}}>Release</button> <button onClick={() => {handleAdd(index)}}>Add to Team</button>
            </div>
            <div key={index} className="empty-slot">
            <h3>Empty Slot</h3>
    </div>
    </>
    )))}

export default PokeTeam