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

      // Fetch individual details (stats, types, moves, weight, experience, species)
      const detailedList = await Promise.all(
        data.results.map(async (pokemon) => {
          const detailRes = await fetch(pokemon.url);
          const details = await detailRes.json();

          const getStat = (statName) =>
            details.stats.find((s) => s.stat.name === statName)?.base_stat ?? 'N/A';

          return {
            id: details.id,
            name: details.name,
            sprite: details.sprites.front_default,
            experience: details.base_experience,
            weight: details.weight,
            species: details.species.name,
            types: details.types.map((t) => t.type.name),
            moves: details.moves.slice(0, 4).map((m) => m.move.name), // first 4 moves (or remove .slice(0, 4) for all)
            hp: getStat('hp'),
            attack: getStat('attack'),
            defense: getStat('defense'),
          };
        })
      );

      setPokemonList(detailedList);
    };
    fetchData();
  }, []);

  return { team, setTeam, pokemonList };
};

export default usePokeTeam;