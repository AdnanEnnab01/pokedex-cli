import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export async function startREPL(state: State) {
  const rl = state.rl;

  for await (const line of rl) {
    process.stdout.write("Pokedex > ");
    const words = cleanInput(line);
    const commandName = words[0];
    const command = state.commands[commandName];
    if (command) {
      try {
        await command.callback(state, ...words.slice(1));
      } catch (e) {
        console.log("Error:", e);
      }
    } else {
      console.log("Unknown command");
    }
  }
}
