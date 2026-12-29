import Table from "../components/Table";
import { statusText } from "../game/statusText";
import { useGame } from "../hooks/useGame";

export default function Room({ roomId }: { roomId: string }) {
  const { game, problem, draw } = useGame(roomId);
  const myTurn = game?.status === "playing" && game.turn === game.you;

  return (
    <main>
      <p className="status" aria-live="polite">{problem || statusText(game)}</p>
      <Table game={game} />
      <button onClick={draw} disabled={!myTurn}>Draw 2 cards</button>
      {game?.status === "waiting" && (
        <p>Send your friend this link: <a href={location.href}>{location.href}</a></p>
      )}
    </main>
  );
}
