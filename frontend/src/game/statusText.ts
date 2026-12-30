import { EndReason, GameStatus, Stage, type GameState } from "../types/game";

const STAGE_NAMES: Record<Stage, string> = {
  [Stage.PreFlop]: "Pre-flop",
  [Stage.Flop]: "Flop",
  [Stage.Turn]: "Turn",
  [Stage.River]: "River",
  [Stage.Showdown]: "Showdown",
};

export function statusText(game: GameState | null) {
  if (!game) return "Joining the table…";
  if (game.status === GameStatus.Waiting) return "Waiting for your friend";
  if (game.endReason === EndReason.Left) return "Game over: your friend left";

  const stage = STAGE_NAMES[game.stage];
  if (game.status === GameStatus.Finished) return stage;
  return `${stage}: ${game.turn === game.you ? "your turn" : "friend’s turn"}`;
}
