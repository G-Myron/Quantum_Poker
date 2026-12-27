import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./Home.jsx";
import Room from "./Room.jsx";
import "./style.css";

// Two pages only, so no router library: "/" or "/room/:id".
const roomId = location.pathname.match(/^\/room\/([^/]+)/)?.[1];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Until zero</h1>
    {roomId ? <Room roomId={roomId} /> : <Home />}
  </StrictMode>
);
