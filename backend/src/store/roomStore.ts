import { randomBytes } from "crypto";
import { ROOM_ID_BYTES } from "../constants/constants.ts";
import { createGame } from "../game/rules.ts";
import type { Game, RoomId, RoomStore } from "../types/index.ts";

// Rooms are kept in memory, so a restart erases every room.
const rooms: RoomStore = new Map();

export function createRoom(): RoomId {
  const id = randomBytes(ROOM_ID_BYTES).toString("hex");
  rooms.set(id, createGame());
  return id;
}

export const getRoom = (id: RoomId): Game | undefined => rooms.get(id);
