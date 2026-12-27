// Networking only: receive requests, call the rules in game/, send the result.
import express from "express";
import { createServer } from "http";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { setupSocketHandlers } from "./sockets/index.js";
import roomsRouter from "./routes/rooms.routes.js";

const app = express();
const server = createServer(app); // HTTP and WebSockets share this server
const io = new Server(server);
setupSocketHandlers(io);

// Production: serve the built React app from this same server, so the page,
// the API and the WebSocket share one URL. (In development, Vite serves it.)
const clientDist = fileURLToPath(new URL("../../client/dist", import.meta.url));
app.use(express.static(clientDist)); // "/" and the JS and CSS files
app.get("/room/:id", (req, res) => res.sendFile("index.html", { root: clientDist }));

app.use("/api/rooms", roomsRouter);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
