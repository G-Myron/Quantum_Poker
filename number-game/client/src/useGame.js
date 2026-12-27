import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

// Everything about the socket lives here; components only see data and actions.
export function useGame(roomId) {
  const [game, setGame] = useState(null);       // last state sent by the server
  const [problem, setProblem] = useState("");
  const socketRef = useRef(null);               // a ref, because changing it shouldn't re-render

  useEffect(() => {
    const socket = io();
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

    // Cleanup. In development, StrictMode runs the effect twice to check this works.
    return () => {
      socket.off();
      socket.disconnect();
    };
  }, [roomId]);

  const sendMove = (number) => socketRef.current.emit("move", number);

  return { game, problem, sendMove };
}
