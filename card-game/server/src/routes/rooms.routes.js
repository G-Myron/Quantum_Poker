// HTTP: one request, one response.
import { Router } from "express";
import { createRoom } from "../store/roomStore.js";

const router = Router();

router.post("/", (req, res) => res.status(201).json({ id: createRoom() }));

export default router;
