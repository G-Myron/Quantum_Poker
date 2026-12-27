import type { GameState } from "../types/game";
import CardView from "./CardView";

type Props = { game: GameState | null; onDraw: () => void };

// Stays at the top of the screen while you scroll. Nothing in it moves:
// your hand and the button are always in the same place.
export default function TopPanel({ game, onDraw }: Props) {
  const latest = game?.draws.at(-1);
  const hand = latest?.player === game?.you ? latest : undefined;
  const myTurn = game?.status === "playing" && game.turn === game.you;

  return (
    <header>
      <div className={hand ? "hand mine" : "hand"}>
        {/* Always two slots, so nothing moves. */}
        {[0, 1].map((i) => (
          <CardView key={i} card={hand?.cards[i]} large />
        ))}
      </div>
      <div>
        <p aria-live="polite">{statusText(game)}</p>
        <p className="hint">
          {hand ? "Latest: your cards" : latest ? "Your hand is empty" : "No cards yet"}
        </p>
        <button onClick={onDraw} disabled={!myTurn}>Draw 2 cards</button>
      </div>
    </header>
  );
}

// Worked out from the game state on each render, so it isn't stored.
function statusText(game: GameState | null) {
  if (!game) return "Not in a game.";
  if (game.status === "waiting") return "Waiting for your friend.";
  if (game.status === "playing") return game.turn === game.you ? "Your turn." : "Friend's turn.";
  if (game.endReason === "left") return "Over: your friend left.";
  return game.turn === game.you ? "Over: you drew A♠." : "Over: friend drew A♠.";
}
