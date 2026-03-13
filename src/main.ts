import { initState } from "./state.js";
import { startREPL } from "./repl.js";

async function main() {
  console.log("Welcome to the Pokedex!");
  const state = initState();
  await startREPL(state);
}

main();
