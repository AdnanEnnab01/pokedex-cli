import type { CLICommand, State } from "./state.js";

export const commandExplore: CLICommand = {
  name: "explore",
  description: "Explore a location area",
  callback: async (state: State, ...args: string[]): Promise<void> => {
    const area = args[0];
    if (!area) {
      console.log("Please provide a location area name");
      return;
    }
    console.log(`Exploring ${area}...`);
    const location = await state.pokeapi.fetchLocation(area);
    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  },
};
