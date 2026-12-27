// The messages between browser and server, described as types.
// They must match server/game.js and server/index.js.
export type Card = {
  rank: "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";
  suit: "♠" | "♥" | "♦" | "♣";
};

export type Seat = 0 | 1;

// null = a face-down card: the server doesn't tell us what it is.
export type Draw = { player: Seat; cards: (Card | null)[] };

export type GameState = {
  status: "waiting" | "playing" | "finished";
  turn: Seat;
  draws: Draw[];
  endReason: "ace" | "left" | null;
  you: Seat;
};

export type ServerToClientEvents = {
  state: (state: GameState) => void;
  problem: (message: string) => void;
};

export type ClientToServerEvents = {
  join: (roomId: string) => void;
  draw: () => void;
};
