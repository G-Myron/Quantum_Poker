import { useState } from "react";
import { useGame } from "./useGame.js";

export default function Room({ roomId }) {
  const { game, problem, sendMove } = useGame(roomId);

  return (
    <>
      <p>{statusText(game)}</p>
      {game?.status === "waiting" && (
        <p>Send your friend this link: <a href={location.href}>{location.href}</a></p>
      )}
      <ol>
        {game?.moves.map((move, i) => (
          // An index key is fine: moves are only ever added at the end.
          <li key={i} className={move.player === game.you ? "mine" : "theirs"}>
            {move.number}
          </li>
        ))}
      </ol>
      {game?.status === "playing" && game.turn === game.you && <MoveForm onSend={sendMove} />}
      <p role="alert">{problem}</p>
    </>
  );
}

// Derived from the game state on each render, so it is never stored separately.
function statusText(game) {
  if (!game) return "Not in a game yet.";
  if (game.status === "waiting") return "Waiting for your friend to join.";
  if (game.status === "playing") return game.turn === game.you ? "Your turn." : "Your friend's turn.";
  return game.endReason === "zero" ? "Game over: someone wrote 0." : "Game over: the other player left.";
}

function MoveForm({ onSend }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSend(Number(value));
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="number" step="1" required autoFocus aria-label="Your number"
        value={value} onChange={(e) => setValue(e.target.value)} />
      <button>Send number</button>
    </form>
  );
}
