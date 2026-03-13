import type { CLICommand, State } from "./state.js";

export const commandCatch: CLICommand = {
  name: "catch",
  description: "Try to catch a Pokemon",
  callback: async (state: State, ...args: string[]): Promise<void> => {
    const name = args[0];
    if (!name) {
      console.log("Please provide a Pokemon name");
      return;
    }
    console.log(`Throwing a Pokeball at ${name}...`);
    const pokemon = await state.pokeapi.fetchPokemon(name);
    const chance = 1 - pokemon.base_experience / 500;
    if (Math.random() < chance) {
      console.log(`${name} was caught!`);
      state.pokedex[name] = pokemon;
    } else {
      console.log(`${name} escaped!`);
    }
  },
};
