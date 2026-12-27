// Networking only: receive requests, call the rules in game.js, send the result.
import express from "express";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Server } from "socket.io";
import { createGame, addPlayer, drawCard, removePlayer, publicState } from "./game.js";

const app = express();
const server = createServer(app); // HTTP and WebSockets share this server
const io = new Server(server);

// Room id -> game. Kept in memory, so a restart erases every room.
const games = new Map();

// Production: serve the built React app from this same server, so the page,
// the API and the WebSocket share one URL. (In development, Vite serves it.)
const clientDist = fileURLToPath(new URL("../client/dist", import.meta.url));
app.use(express.static(clientDist)); // "/" and the JS and CSS files
app.get("/room/:id", (req, res) => res.sendFile("index.html", { root: clientDist }));

// HTTP: one request, one response.
app.post("/api/rooms", (req, res) => {
  const id = randomBytes(4).toString("hex");
  games.set(id, createGame());
  res.status(201).json({ id });
});

// Each player gets their own view of the state, plus which seat is theirs.
function broadcast(game) {
  game.players.forEach((socketId, seat) => {
    io.to(socketId).emit("state", { ...publicState(game, seat), you: seat });
  });
}

// WebSockets: the connection stays open and both sides can send at any time.
// This runs once for every browser that connects.
io.on("connection", (socket) => {
  socket.on("join", (roomId) => {
    if (socket.data.roomId) return; // already in a room
    const game = games.get(roomId);
    if (!game) return socket.emit("problem", "This room doesn't exist.");
    if (game.status !== "waiting") return socket.emit("problem", "This game is full or over.");

    socket.data.roomId = roomId; // remember the room for later events
    addPlayer(game, socket.id);
    broadcast(game);
  });

  // The browser only asks to draw. The server decides which card comes out.
  socket.on("draw", () => {
    const game = games.get(socket.data.roomId);
    if (game && drawCard(game, socket.id)) broadcast(game);
  });

  socket.on("disconnect", () => {
    const game = games.get(socket.data.roomId);
    if (!game) return;
    removePlayer(game, socket.id);
    broadcast(game);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
