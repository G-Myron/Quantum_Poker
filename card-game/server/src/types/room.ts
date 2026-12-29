import type { Game } from "./game.js";

export type RoomId = string;

export type RoomStore = Map<RoomId, Game>;

export type CreateRoomResponse = {
  id: RoomId;
};
