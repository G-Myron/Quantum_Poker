import type { GameState } from "../types/game";

export function statusText(game: GameState | null) {
  if (!game) return "Joining the table…";
  if (game.status === "waiting") return "Waiting for your friend";
  if (game.status === "playing") return game.turn === game.you ? "Your turn" : "Friend’s turn";
  if (game.endReason === "left") return "Game over: your friend left";
  return game.turn === game.you ? "Game over: you drew A♠" : "Game over: your friend drew A♠";
}
