import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
import type { ClientToServerEvents, GameState, ServerToClientEvents } from "../types/game";

type GameSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

// All the socket code is here. Components only get data and actions.
export function useGame(roomId: string) {
  const [game, setGame] = useState<GameState | null>(null); // latest state from the backend
  const [problem, setProblem] = useState("");
  const socketRef = useRef<GameSocket | null>(null); // a ref: changing it must not re-render

  useEffect(() => {
    const socket: GameSocket = io();
    socketRef.current = socket;

    // "connect" also fires after an automatic reconnect.
    socket.on("connect", () => socket.emit("join", roomId));
    socket.on("state", (state) => {
      setGame(state);
      setProblem("");
    });
    socket.on("problem", setProblem);
    socket.on("disconnect", () => {
      setGame(null);
      setProblem("Connection lost.");
    });

    // Cleanup when the component goes away.
    return () => {
      socket.off();
      socket.disconnect();
    };
  }, [roomId]);

  const check = () => socketRef.current?.emit("check");
  const restart = () => socketRef.current?.emit("restart");

  return { game, problem, check, restart };
}
