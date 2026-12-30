import type { Server, Socket } from "socket.io";
import type { PlayerId } from "./game.ts";
import type { RoomId } from "./room.ts";
import type { GameView } from "./view.ts";

export type ServerToClientEvents = {
  state: (state: GameView) => void;
  problem: (message: string) => void;
};

export type ClientToServerEvents = {
  join: (roomId: RoomId) => void;
  check: () => void;
  restart: () => void;
};

export type InterServerEvents = Record<string, never>;

export type SocketData = {
  playerId?: PlayerId;
  roomId?: RoomId;
};

export type GameServer = Server<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

export type GameSocket = Socket<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;
