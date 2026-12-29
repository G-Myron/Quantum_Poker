import express from "express";
import { createServer } from "http";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { setupSocketHandlers } from "./sockets/index.ts";
import roomsRouter from "./routes/rooms.routes.ts";

const app = express();
const server = createServer(app); // HTTP and WebSockets share this server
const io = new Server(server);
setupSocketHandlers(io);

// Production: serve the built React app from this same server. (In development, Vite serves it)
const clientDist = fileURLToPath(new URL("../../client/dist", import.meta.url));
app.use(express.static(clientDist));
app.get("/room/:id", (_req, res) => res.sendFile("index.html", { root: clientDist }));


// Routers
app.use("/api/rooms", roomsRouter);

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
