import { useState, useEffect } from 'react';

const usePokeTeam = () => {
  // 1. Team starts with 6 empty slots
  const [team, setTeam] = useState(Array(6).fill(null));
  // 2. Separate list for the fetched Pokémon options
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=6');
      const data = await response.json();

      const formattedList = data.results.map((pokemon) => {
        const id = pokemon.url.split('/').filter(Boolean).pop();
        const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

        return {
          ...pokemon,
          id,
          sprite: spriteUrl,
        };
      });

      // Populate the available list, NOT the team
      setPokemonList(formattedList);
    };

    fetchData();
  }, []);

  return { team, setTeam, pokemonList };
};

export default usePokeTeam;