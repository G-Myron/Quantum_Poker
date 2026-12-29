import type { Card } from "./card.ts";
import type { EndReason, GameStatus, Seat } from "./game.ts";

export type HiddenHand = (Card | null)[];

export type GameView = {
  status: GameStatus;
  turn: Seat;
  endReason: EndReason;
  you: Seat;
  deckCount: number;
  hands: [HiddenHand, HiddenHand];
};
