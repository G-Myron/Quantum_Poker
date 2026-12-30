// The messages between browser and backend.
// They must match the ones defined in the backend.
export const Rank = {
  Ace: "A",
  Two: "2",
  Three: "3",
  Four: "4",
  Five: "5",
  Six: "6",
  Seven: "7",
  Eight: "8",
  Nine: "9",
  Ten: "10",
  Jack: "J",
  Queen: "Q",
  King: "K",
} as const;

export type Rank = (typeof Rank)[keyof typeof Rank];

export const Suit = {
  Spades: "♠",
  Hearts: "♥",
  Diamonds: "♦",
  Clubs: "♣",
} as const;

export type Suit = (typeof Suit)[keyof typeof Suit];

export type Card = {
  rank: Rank;
  suit: Suit;
};

export type Seat = 0 | 1;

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

// null = a face-down card: the backend doesn't tell us what it is.
export type Hand = (Card | null)[];

export type GameState = {
  status: GameStatus;
  stage: Stage;
  turn: Seat;
  endReason: EndReason;
  you: Seat;
  round: number;
  hands: [Hand, Hand];
  board: Hand;
};

export type ServerToClientEvents = {
  state: (state: GameState) => void;
  problem: (message: string) => void;
};

export type ClientToServerEvents = {
  join: (roomId: string) => void;
  check: () => void;
  restart: () => void;
};
