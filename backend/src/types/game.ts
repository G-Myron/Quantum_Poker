import type { Card } from "./card.ts";

export type GameStatus = "waiting" | "playing" | "finished";

export type EndReason = "ace" | "left" | null;

export type Seat = 0 | 1;

export type PlayerId = string;

export type Hand = Card[];

export type Game = {
  status: GameStatus;
  players: PlayerId[];
  deck: Card[];
  hands: [Hand, Hand];
  turn: Seat;
  endReason: EndReason;
};
