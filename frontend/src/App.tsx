import Home from "./pages/Home";
import Room from "./pages/Room";

// TODO: Add router library when we have more than two pages.

// Extract the room ID from the URL
const roomId = location.pathname.match(/^\/room\/([^/]+)/)?.[1];

export default function App() {
  return (
    <>
      <h1>Draw the ace of spades</h1>
      {roomId ? <Room roomId={roomId} /> : <Home />}
    </>
  );
}
