import type { GameState } from "../types/game";
import CardView from "./CardView";

type Props = { game: GameState | null; onDraw: () => void };

// Stays at the top of the screen while you scroll. Nothing in it moves:
// the latest card and the button are always in the same place.
export default function TopPanel({ game, onDraw }: Props) {
  const latest = game?.draws.at(-1);
  const myTurn = game?.status === "playing" && game.turn === game.you;

  return (
    <header>
      <CardView card={latest?.card} large />
      <div>
        <p aria-live="polite">{statusText(game)}</p>
        <p className="hint">
          {latest ? `Last card: ${latest.player === game?.you ? "you" : "your friend"}` : "No cards yet"}
        </p>
        <button onClick={onDraw} disabled={!myTurn}>Draw a card</button>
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
