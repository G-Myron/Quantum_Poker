import { useGame } from "../hooks/useGame";
import CardView from "../components/CardView";
import TopPanel from "../components/TopPanel";

export default function Room({ roomId }: { roomId: string }) {
  const { game, problem, draw } = useGame(roomId);
  // A copy without the newest card (it is in the top panel), newest first.
  const older = game ? game.draws.slice(0, -1).reverse() : [];

  return (
    <>
      <TopPanel game={game} onDraw={draw} />

      {game?.status === "waiting" && (
        <p>Send your friend this link: <a href={location.href}>{location.href}</a></p>
      )}
      <p role="alert">{problem}</p>

      <ol>
        {older.map(({ player, card }) => (
          <li key={card.rank + card.suit}>
            <CardView card={card} />
            <span>{player === game?.you ? "You" : "Friend"}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
