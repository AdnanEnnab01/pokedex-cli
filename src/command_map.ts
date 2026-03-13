import type { CLICommand, State } from "./state.js";

export const commandMap: CLICommand = {
  name: "map",
  description: "Displays the next 20 location areas",
  callback: async (state: State): Promise<void> => {
    const data = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
    for (const loc of data.results) {
      console.log(loc.name);
    }
  },
};

export const commandMapB: CLICommand = {
  name: "mapb",
  description: "Displays the previous 20 location areas",
  callback: async (state: State): Promise<void> => {
    if (!state.prevLocationsURL) {
      console.log("you're on the first page");
      return;
    }
    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
    for (const loc of data.results) {
      console.log(loc.name);
    }
  },
};
