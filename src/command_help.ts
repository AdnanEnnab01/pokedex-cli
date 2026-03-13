import type { CLICommand, State } from "./state.js";

export const commandHelp: CLICommand = {
  name: "help",
  description: "Displays a help message",
  callback: async (state: State): Promise<void> => {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    for (const command of Object.values(state.commands)) {
      console.log(`${command.name}: ${command.description}`);
    }
  },
};
