import express from "express";
import { createServer } from "http";
import { randomBytes } from "crypto";
import { fileURLToPath } from "url";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

// All game sessions live in memory: a server restart erases them.
const rooms = new Map();

// What clients may see (socket ids stay private).
const publicState = (r) => ({
  status: r.status,          // "waiting" | "playing" | "finished"
  turn: r.turn,              // 0 or 1: whose move it is
  moves: r.moves,            // [{ player, number }]
  endReason: r.endReason,    // null | "zero" | "left"
});

// Each player gets the shared state plus their own seat.
function broadcast(room) {
  room.players.forEach((socketId, seat) => {
    io.to(socketId).emit("state", { ...publicState(room), you: seat });
  });
}

const page = (req, res) => res.sendFile(fileURLToPath(new URL("index.html", import.meta.url)));
app.get("/", page);
app.get("/room/:id", page);

app.post("/api/rooms", (req, res) => {
  const id = randomBytes(4).toString("hex");
  rooms.set(id, { status: "waiting", players: [], turn: 0, moves: [], endReason: null });
  res.status(201).json({ id });
});

app.get("/api/rooms/:id", (req, res) => {
  const room = rooms.get(req.params.id);
  if (!room) return res.status(404).json({ error: "Room not found" });
  res.json(publicState(room));
});

io.on("connection", (socket) => {
  socket.on("join", (roomId) => {
    if (socket.data.roomId) return;
    const room = rooms.get(roomId);
    if (!room) return socket.emit("problem", "This room doesn't exist.");
    if (room.status !== "waiting") return socket.emit("problem", "This game is full or over.");

    socket.data.roomId = roomId;
    room.players.push(socket.id);
    if (room.players.length === 2) room.status = "playing";
    broadcast(room);
  });

  socket.on("move", (number) => {
    const room = rooms.get(socket.data.roomId);
    if (!room || room.status !== "playing") return;
    const seat = room.players.indexOf(socket.id);
    if (seat !== room.turn) return socket.emit("problem", "It isn't your turn.");
    if (!Number.isSafeInteger(number)) return socket.emit("problem", "Send a whole number.");

    room.moves.push({ player: seat, number });
    if (number === 0) {
      room.status = "finished";
      room.endReason = "zero";
    } else {
      room.turn = 1 - room.turn;
    }
    broadcast(room);
  });

  socket.on("disconnect", () => {
    const room = rooms.get(socket.data.roomId);
    if (!room) return;
    if (room.status === "waiting") {
      room.players = [];
    } else if (room.status === "playing") {
      room.status = "finished";
      room.endReason = "left";
      broadcast(room);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`http://localhost:${PORT}`));
