// WebSockets: the connection stays open and both sides can send at any time.
// This runs once for every browser that connects.
import { addPlayer, drawCard, removePlayer, publicState } from "../game/rules.js";
import { games } from "../store/roomStore.js";

// Each player gets their own view of the state, plus which seat is theirs.
function broadcast(io, game) {
  game.players.forEach((socketId, seat) => {
    io.to(socketId).emit("state", { ...publicState(game, seat), you: seat });
  });
}

export function setupSocketHandlers(io) {
  io.on("connection", (socket) => {
    socket.on("join", (roomId) => {
      if (socket.data.roomId) return; // already in a room
      const game = games.get(roomId);
      if (!game) return socket.emit("problem", "This room doesn't exist.");
      if (game.status !== "waiting") return socket.emit("problem", "This game is full or over.");

      socket.data.roomId = roomId; // remember the room for later events
      addPlayer(game, socket.id);
      broadcast(io, game);
    });

    // The browser only asks to draw. The server decides which card comes out.
    socket.on("draw", () => {
      const game = games.get(socket.data.roomId);
      if (game && drawCard(game, socket.id)) broadcast(io, game);
    });

    socket.on("disconnect", () => {
      const game = games.get(socket.data.roomId);
      if (!game) return;
      removePlayer(game, socket.id);
      broadcast(io, game);
    });
  });
}
