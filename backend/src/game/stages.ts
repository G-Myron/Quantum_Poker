// The stages of a hand: what comes next, and how much of the board is face up.
import { Stage } from "../types/index.ts";

export const NEXT_STAGE: Record<Stage, Stage> = {
  [Stage.PreFlop]: Stage.Flop,
  [Stage.Flop]: Stage.Turn,
  [Stage.Turn]: Stage.River,
  [Stage.River]: Stage.Showdown,
  [Stage.Showdown]: Stage.Showdown,
};

export const BOARD_CARDS_SHOWN: Record<Stage, number> = {
  [Stage.PreFlop]: 0,
  [Stage.Flop]: 3,
  [Stage.Turn]: 4,
  [Stage.River]: 5,
  [Stage.Showdown]: 5,
};
