import { useGame } from "../hooks/useGame";
import CardView from "../components/CardView";
import TopPanel from "../components/TopPanel";

export default function Room({ roomId }: { roomId: string }) {
  const { game, problem, draw } = useGame(roomId);
  // Leave out the newest turn only while it is in your hand; newest first.
  const latest = game?.draws.at(-1);
  const hand = latest?.player === game?.you ? latest : undefined;
  const older = game ? game.draws.filter((turn) => turn !== hand).reverse() : [];

  return (
    <>
      <TopPanel game={game} onDraw={draw} />

      {game?.status === "waiting" && (
        <p>Send your friend this link: <a href={location.href}>{location.href}</a></p>
      )}
      <p role="alert">{problem}</p>

      <ol>
        {older.map(({ player, cards }, i) => {
          const mine = player === game?.you;
          return (
            // Count from the oldest turn, so a turn keeps its key as new ones arrive.
            <li key={older.length - i} className={`hand ${mine ? "mine" : "theirs"}`}>
              <span className="owner">{mine ? "You" : "Friend"}</span>
              <div className="cards">
                {cards.map((card, j) => (
                  <CardView key={j} card={card} />
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
