export default function Home() {
  async function createGame() {
    const res = await fetch("/api/rooms", { method: "POST" });
    if (!res.ok) return;
    const { id } = await res.json();
    location.assign(`/room/${id}`);
  }

  return <button onClick={createGame}>Create game</button>;
}
