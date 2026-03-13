import { createInterface, type Interface } from "readline";
import { commandMap, commandMapB } from "./command_map.js";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const state: State = {
    rl,
    commands: {},
    pokeapi: new PokeAPI(),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };

  state.commands[commandHelp.name] = commandHelp;
  state.commands[commandExit.name] = commandExit;
  state.commands[commandMap.name] = commandMap;
  state.commands[commandMapB.name] = commandMapB;
  state.commands[commandExplore.name] = commandExplore;
  state.commands[commandCatch.name] = commandCatch;

  return state;
}
