import type { Card } from "./card.js";
import type { EndReason, GameStatus, Seat } from "./game.js";

export type HiddenHand = (Card | null)[];

export type GameView = {
  status: GameStatus;
  turn: Seat;
  endReason: EndReason;
  you: Seat;
  deckCount: number;
  hands: [HiddenHand, HiddenHand];
};
