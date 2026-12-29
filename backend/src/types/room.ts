import type { Game } from "./game.ts";

export type RoomId = string;

export type RoomStore = Map<RoomId, Game>;

export type CreateRoomResponse = {
  id: RoomId;
};
