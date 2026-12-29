import { addPlayer, removePlayer, check, restartGame } from "../game/rules.ts";
import { viewFor } from "../game/view.ts";
import { getRoom } from "../store/roomStore.ts";
import type { Game, GameServer, PlayerId, RoomId, Seat } from "../types/index.ts";

// Each player gets their own view of the state.
function broadcast(io: GameServer, game: Game): void {
  game.players.forEach((socketId, index) => {
    const seat = index as Seat;
    io.to(socketId).emit("state", viewFor(game, seat));
  });
}

export function setupSocketHandlers(io: GameServer): void {
  io.on("connection", (socket) => {
    socket.on("join", (roomId: RoomId) => {
      if (socket.data.roomId) return; // already in a room
      
      const game = getRoom(roomId);
      if (!game)
        return socket.emit("problem", "This room doesn't exist.");
      if (game.status === "playing")
        return socket.emit("problem", "This game is full.");
      if (game.status === "finished")
        return socket.emit("problem", "This game is over.");

      socket.data.roomId = roomId;
      addPlayer(game, socket.id);
      broadcast(io, game);
    });

    // Both actions work the same way: apply the rule, then tell both players.
    const play = (rule: (game: Game, playerId: PlayerId) => boolean) => {
      const roomId = socket.data.roomId;
      if (!roomId) return;
      const game = getRoom(roomId);
      if (game && rule(game, socket.id)) broadcast(io, game);
    };
    socket.on("check", () => play(check));
    socket.on("restart", () => play(restartGame));

    socket.on("disconnect", () => {
      const roomId = socket.data.roomId;
      if (!roomId) return;
      const game = getRoom(roomId);
      if (!game) return;
      removePlayer(game, socket.id);
      broadcast(io, game);
    });
  });
}
