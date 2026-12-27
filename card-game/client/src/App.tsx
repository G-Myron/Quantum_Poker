import Home from "./pages/Home";
import Room from "./pages/Room";

// Only two pages ("/" and "/room/:id"), so no router library yet.
const roomId = location.pathname.match(/^\/room\/([^/]+)/)?.[1];

export default function App() {
  return (
    <>
      <h1>Draw the ace of spades</h1>
      {roomId ? <Room roomId={roomId} /> : <Home />}
    </>
  );
}
