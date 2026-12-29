import { randomBytes } from "crypto";
import { createGame } from "../game/rules.js";

// Rooms are kept in memory, so a restart erases every room.
const rooms = new Map();

export function createRoom() {
  const id = randomBytes(4).toString("hex");
  rooms.set(id, createGame());
  return id;
}

export const getRoom = (id) => rooms.get(id);
