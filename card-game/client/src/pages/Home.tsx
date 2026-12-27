// Start page: ask the server for a new room, then go to it.
export default function Home() {
  async function createRoom() {
    const res = await fetch("/api/rooms", { method: "POST" });
    if (!res.ok) return;
    const { id } = await res.json();
    location.assign(`/room/${id}`);
  }

  return <button onClick={createRoom}>Create game</button>;
}
