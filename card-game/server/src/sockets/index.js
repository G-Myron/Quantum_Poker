// WebSockets: translate messages from the browser into calls to the rules.
import { addPlayer, drawCards, removePlayer } from "../game/rules.js";
import { viewFor } from "../game/view.js";
import { getRoom } from "../store/roomStore.js";

// Each player gets their own view of the state.
function broadcast(io, game) {
  game.players.forEach((socketId, seat) => {
    io.to(socketId).emit("state", viewFor(game, seat));
  });
}

export function setupSocketHandlers(io) {
  io.on("connection", (socket) => {
    socket.on("join", (roomId) => {
      if (socket.data.roomId) return; // already in a room
      const game = getRoom(roomId);
      if (!game) return socket.emit("problem", "This room doesn't exist.");
      if (game.status !== "waiting") return socket.emit("problem", "This game is full or over.");

      socket.data.roomId = roomId;
      addPlayer(game, socket.id);
      broadcast(io, game);
    });

    socket.on("draw", () => {
      const game = getRoom(socket.data.roomId);
      if (game && drawCards(game, socket.id)) broadcast(io, game);
    });

    socket.on("disconnect", () => {
      const game = getRoom(socket.data.roomId);
      if (!game) return;
      removePlayer(game, socket.id);
      broadcast(io, game);
    });
  });
}
