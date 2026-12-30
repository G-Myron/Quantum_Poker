import express from "express";
import { createServer } from "http";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { setupSocketHandlers } from "./sockets/index.ts";
import roomsRouter from "./routes/rooms.routes.ts";
import { ensureSession } from "./auth/session.ts";
import { DEFAULT_PORT, TRUST_PROXY_HOPS } from "./constants/constants.ts";

const app = express();
app.set("trust proxy", TRUST_PROXY_HOPS); // Trust the platform's reverse proxy (HTTPS is terminated there)
const server = createServer(app); // HTTP and WebSockets share this server
const io = new Server(server);
setupSocketHandlers(io);

// Production: serve the built React app from this same server. (In development, Vite serves it)
const frontendDist = fileURLToPath(new URL("../../frontend/dist", import.meta.url));
app.use(express.static(frontendDist));
app.get("/room/:id", (_req, res) => res.sendFile("index.html", { root: frontendDist }));


// Every API call makes sure the browser has a session cookie.
app.use("/api", ensureSession);
app.post("/api/session", (_req, res) => res.status(204).end());

// Routers
app.use("/api/rooms", roomsRouter);

const PORT = Number(process.env.PORT) || DEFAULT_PORT;
server.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
