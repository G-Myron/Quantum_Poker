import type { GameState, Stage } from "../types/game";

const STAGE_NAMES: Record<Stage, string> = {
  preFlop: "Pre-flop",
  flop: "Flop",
  turn: "Turn",
  river: "River",
  showdown: "Showdown",
};

export function statusText(game: GameState | null) {
  if (!game) return "Joining the table…";
  if (game.status === "waiting") return "Waiting for your friend";
  if (game.endReason === "left") return "Game over: your friend left";

  const stage = STAGE_NAMES[game.stage];
  if (game.status === "finished") return stage;
  return `${stage}: ${game.turn === game.you ? "your turn" : "friend’s turn"}`;
}
