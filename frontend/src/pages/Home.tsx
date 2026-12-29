import { ApiRoutes } from "../api/apiRoutes";

// Start page: ask the backend for a new room, then go to it.
export default function Home() {
  async function createRoom() {
    const res = await fetch(ApiRoutes.ROOMS, { method: "POST" });
    const { id } = await res.json();
    location.assign(`/room/${id}`);
  }

  return (
    <>
      <button onClick={createRoom}>Create game</button>
    </>
  );
}
