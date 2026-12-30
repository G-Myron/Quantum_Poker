import Table from "../components/Table";
import { statusText } from "../game/statusText";
import { useGame } from "../hooks/useGame";
import { EndReason, GameStatus } from "../types/game";

export default function Room({ roomId }: { roomId: string }) {
  const { game, problem, check, restart } = useGame(roomId);
  const myTurn = game?.status === GameStatus.Playing && game.turn === game.you;

  return (
    <main>
      <p className="status" aria-live="polite">{problem || statusText(game)}</p>
      <Table game={game} />
      {game?.endReason === EndReason.Showdown
        ? <button onClick={restart}>Restart game</button>
        : <button onClick={check} disabled={!myTurn}>Check</button>}
      {game?.status === GameStatus.Waiting && (
        <p>Send your friend this link: <a href={location.href}>{location.href}</a></p>
      )}
    </main>
  );
}
