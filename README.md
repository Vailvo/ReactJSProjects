# PokeTeam Creator

A React web application built with Vite that lets users assemble, inspect, and manage a 6-Pokémon team using live data from [PokéAPI](https://pokeapi.co/).

## Features

- **6-Slot Team Grid:** Initializes with six empty slots that can be populated individually or randomized all at once.
- **Random Team Assembly:** Uses an unbiased Fisher-Yates shuffle to generate a unique 6-Pokémon team with a single click.
- **Detailed Pokémon Stats:** Fetches and displays each Pokémon's sprite, species, types, base experience, weight (converted from hectograms to kilograms), base stats (HP, Attack, Defense), and moves list.
- **Slot Management:** Add Pokémon to open slots or release individual team members back to an empty slot state.

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`, custom `usePokeTeam` hook)
- **Build Tool:** Vite
- **API:** [PokéAPI v2](https://pokeapi.co/api/v2/)

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   └── PokeTeam.jsx      # Renders the 6-slot team grid, stats, and Add/Release controls
│   ├── utils/
│   │   └── usePokeTeam.js    # Custom hook for fetching PokéAPI data and managing team state
│   ├── App.jsx               # Main application container and team state handlers
│   ├── App.css               # Component and layout styling
│   └── main.jsx              # Application entry point
├── index.html
├── package.json
└── vite.config.js
