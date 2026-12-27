// HTTP: one request, one response.
import { Router } from "express";
import { randomBytes } from "crypto";
import { createGame } from "../game/rules.js";
import { games } from "../store/roomStore.js";

const router = Router();

router.post("/", (req, res) => {
  const id = randomBytes(4).toString("hex");
  games.set(id, createGame());
  res.status(201).json({ id });
});

export default router;
