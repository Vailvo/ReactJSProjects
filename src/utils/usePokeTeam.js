import { useState } from 'react'
import { useEffect } from 'react'

const usePokeTeam = () => {
  const [team, setTeam] = useState(Array(6))
  useEffect(() => {
    // Initialize the team with default values
    setTeam(Array(6).fill(null))
    const fetchData = async () => {
      // Implementation for fetching data
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=6')
      const data = await response.json()
      setTeam(data.results)
    }
    fetchData()
  }, [])
  return [team, setTeam]
}

export default usePokeTeam