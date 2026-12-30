import type { Card } from "./card.ts";

export const GameStatus = {
  Waiting: "waiting",
  Playing: "playing",
  Finished: "finished",
} as const;
export type GameStatus = (typeof GameStatus)[keyof typeof GameStatus];

export const Stage = {
  PreFlop: "preFlop",
  Flop: "flop",
  Turn: "turn",
  River: "river",
  Showdown: "showdown",
} as const;
export type Stage = (typeof Stage)[keyof typeof Stage];

export const EndReason = {
  Showdown: "showdown",
  Left: "left",
} as const;
export type EndReason = (typeof EndReason)[keyof typeof EndReason] | null;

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
