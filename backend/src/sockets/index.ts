import { getSession, parseCookies } from "../auth/session.ts";
import { LEAVE_GRACE_MS, SESSION_COOKIE } from "../constants/constants.ts";
import { addPlayer, removePlayer, check, restartGame } from "../game/rules.ts";
import { viewFor } from "../game/view.ts";
import { getRoom } from "../store/roomStore.ts";
import { GameStatus } from "../types/index.ts";
import type { Game, GameServer, PlayerId, RoomId, Seat } from "../types/index.ts";

// Each player gets their own view of the state.
function broadcast(io: GameServer, game: Game): void {
  game.players.forEach((playerId, index) => {
    const seat = index as Seat;
    io.to(playerRoom(playerId)).emit("state", viewFor(game, seat));
  });
}

const playerRoom = (playerId: PlayerId): string => `player:${playerId}`;
const sessionKey = (roomId: RoomId, playerId: PlayerId): string => `${roomId}:${playerId}`;

export function setupSocketHandlers(io: GameServer): void {
  io.use((socket, next) => {
    const token = parseCookies(socket.handshake.headers.cookie)[SESSION_COOKIE];
    const session = getSession(token);
    if (!session) return next(new Error("unauthorized"));

    socket.data.playerId = session.playerId;
    next();
  });

  // Active sockets per player in each room, so multiple tabs do not count as leaving.
  const activeSockets = new Map<string, Set<string>>();
  const leaveTimers = new Map<string, NodeJS.Timeout>();

  io.on("connection", (socket) => {
    const playerId = socket.data.playerId;
    if (!playerId) {
      socket.disconnect(true);
      return;
    }

    // All tabs of the same player receive the same state.
    socket.join(playerRoom(playerId));

    socket.on("join", (roomId: RoomId) => {
      if (socket.data.roomId) return; // already in a room

      if (typeof roomId !== "string") {
        return socket.emit("problem", "This room doesn't exist.");
      }
      const game = getRoom(roomId);
      if (!game) {
        return socket.emit("problem", "This room doesn't exist.");
      }

      const isMember = game.players.includes(playerId);
      if (!isMember) {
        if (game.status === GameStatus.Playing || game.players.length >= 2) {
          return socket.emit("problem", "This game is full.");
        }
        if (game.status === GameStatus.Finished) {
          return socket.emit("problem", "This game is over.");
        }
      }

      socket.data.roomId = roomId;

      const key = sessionKey(roomId, playerId);
      const pendingLeave = leaveTimers.get(key);
      if (pendingLeave) {
        clearTimeout(pendingLeave);
        leaveTimers.delete(key);
      }

      const sockets = activeSockets.get(key) ?? new Set<string>();
      sockets.add(socket.id);
      activeSockets.set(key, sockets);

      addPlayer(game, playerId);
      broadcast(io, game);
    });

    // Both actions work the same way: apply the rule, then tell both players.
    const play = (rule: (game: Game, playerId: PlayerId) => boolean) => {
      const roomId = socket.data.roomId;
      if (!roomId) return;
      const game = getRoom(roomId);
      if (game && rule(game, playerId)) broadcast(io, game);
    };
    socket.on("check", () => play(check));
    socket.on("restart", () => play(restartGame));

    socket.on("disconnect", () => {
      const roomId = socket.data.roomId;
      if (!roomId) return;

      const key = sessionKey(roomId, playerId);
      const sockets = activeSockets.get(key);
      if (sockets) {
        sockets.delete(socket.id);
        if (sockets.size > 0) return;
        activeSockets.delete(key);
      }

      const existingTimer = leaveTimers.get(key);
      if (existingTimer) clearTimeout(existingTimer);

      const timer = setTimeout(() => {
        leaveTimers.delete(key);
        if (activeSockets.has(key)) return;

        const game = getRoom(roomId);
        if (!game) return;
        removePlayer(game, playerId);
        broadcast(io, game);
      }, LEAVE_GRACE_MS);
      timer.unref();
      leaveTimers.set(key, timer);
    });
  });
}
