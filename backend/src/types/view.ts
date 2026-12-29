import type { Card } from "./card.ts";
import type { EndReason, GameStatus, Seat, Stage } from "./game.ts";

export type HiddenHand = (Card | null)[];

export type GameView = {
  status: GameStatus;
  stage: Stage;
  turn: Seat;
  endReason: EndReason;
  you: Seat;
  round: number;
  hands: [HiddenHand, HiddenHand];
  board: HiddenHand;
};
