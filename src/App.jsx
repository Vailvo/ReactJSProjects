import usePokeTeam from './utils/usePokeTeam.js'
import PokeTeam from './components/PokeTeam.jsx'
import './App.css'

function App() {
  const [team, setTeam] = usePokeTeam()
  const handleRemove = (index) => {
    const updatedTeam = [...team]
    updatedTeam[index] = null
    setTeam(updatedTeam)
  }
  const handleAdd = (index) => {
    if (team[index]) {
      alert('This slot is already filled. Please remove the existing Pokemon before adding a new one.')
      return
    }
    else {
      team.filter(pokemon => pokemon !== null).length >= 6 ? alert('Your team is full. Please remove a Pokemon before adding a new one.') : null
      const updatedTeam = [...team]
      updatedTeam[index] = { name: `Pokemon ${index + 1}`, image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png` }
      setTeam(updatedTeam)
  }}
  

  return (
    <>
    
      <h1>PokeAPI</h1>
      <div key="pokemon-card" className="card">
        <PokeTeam handleRemove={handleRemove} handleAdd={handleAdd} team={team} />
        <div className="team-container"></div>
      
      </div>
      
    </>
  )}


export default App
