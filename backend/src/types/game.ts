import type { Card } from "./card.ts";

export type GameStatus = "waiting" | "playing" | "finished";

export type Stage = "preFlop" | "flop" | "turn" | "river" | "showdown";

export type EndReason = "showdown" | "left" | null;

export type Seat = 0 | 1;

export type PlayerId = string;

export type Hand = Card[];

export type Game = {
  status: GameStatus;
  players: PlayerId[];
  hands: [Hand, Hand]; // 2 cards per seat
  board: Card[];       // 5 cards in the center of the table
  stage: Stage;
  turn: Seat;          // seat that checks next
  round: number;       // goes up with every new deal
  endReason: EndReason;
};
