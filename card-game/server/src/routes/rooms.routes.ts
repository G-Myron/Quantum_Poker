import { Router, type Request, type Response } from "express";
import { createRoom } from "../store/roomStore.ts";
import type { CreateRoomResponse } from "../types/index.ts";

const router = Router();

router.post("/", (_req: Request, res: Response) => {
    res.status(201).json({ id: createRoom() } satisfies CreateRoomResponse);
});

export default router;
