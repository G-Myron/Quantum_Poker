// The messages between browser and backend.
// They must match the ones defined in the backend.
export type Card = {
  rank: "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";
  suit: "♠" | "♥" | "♦" | "♣";
};

export type Seat = 0 | 1;

export type Stage = "preFlop" | "flop" | "turn" | "river" | "showdown";

// null = a face-down card: the backend doesn't tell us what it is.
export type Hand = (Card | null)[];

export type GameState = {
  status: "waiting" | "playing" | "finished";
  stage: Stage;
  turn: Seat;
  endReason: "showdown" | "left" | null;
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
