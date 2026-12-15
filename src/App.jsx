import usePokeTeam from './utils/usePokeTeam.js'
import PokeTeam from './components/PokeTeam.jsx'
import './App.css'

function App() {
  // list starts as empty
  const { team, setTeam, pokemonList } = usePokeTeam()
// removes an individual pokemon within the array
  const handleRemove = (index) => {
    const updatedTeam = [...team]
    updatedTeam[index] = null
    setTeam(updatedTeam)
  }
// assembleTeam randomizes, disables repeat pokemon and checks team quantity list values
// will not exceed the array of 6 pokemon
  const assembleTeam = () => {
    if (!pokemonList || pokemonList.length === 0) return;

    const shuffled = [...pokemonList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setTeam(shuffled.slice(0, 6));
  };
// handleAdd adds a pokemon once it is released
  const handleAdd = (index) => {
    if (team[index]) {
      alert('This slot is already filled. Please remove the existing Pokemon before adding a new one.')
      return
    }

    if (team.filter(pokemon => pokemon !== null).length >= 6) {
      alert('Your team is full. Please remove a Pokemon before adding a new one.')
      return
    }

    const updatedTeam = [...team]
    // Uses the fetched Pokémon at that index if available, otherwise falls back to ID
    const selected = pokemonList[index] || {
      name: `Pokemon ${index + 1}`,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
    }

    updatedTeam[index] = selected
    setTeam(updatedTeam)
  }

  return (
    <>
      <h1>PokeTeam Creator</h1>
      <button onClick={assembleTeam}>
        Assemble my PokeTeam
      </button>
      <div className="card">
        <PokeTeam
          handleRemove={handleRemove}
          assembleTeam={assembleTeam}
          handleAdd={handleAdd}
          team={team}
        />
        <div className="team-container"></div>
      </div>
    </>
  )
}

export default App