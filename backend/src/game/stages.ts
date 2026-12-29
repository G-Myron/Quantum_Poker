// The stages of a hand: what comes next, and how much of the board is face up.
import type { Stage } from "../types/index.ts";

export const NEXT_STAGE: Record<Stage, Stage> = {
  preFlop: "flop",
  flop: "turn",
  turn: "river",
  river: "showdown",
  showdown: "showdown",
};

export const BOARD_CARDS_SHOWN: Record<Stage, number> = {
  preFlop: 0,
  flop: 3,
  turn: 4,
  river: 5,
  showdown: 5,
};
