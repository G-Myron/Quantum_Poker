// The rules of the game. No networking here.
import { shuffledDeck } from "./deck.ts";
import { NEXT_STAGE } from "./stages.ts";
import { EndReason, GameStatus, Stage } from "../types/index.ts";
import type { Game, PlayerId } from "../types/index.ts";

// One game, going through: waiting -> playing -> finished.
export function createGame(): Game {
  return {
    status: GameStatus.Waiting,
    players: [],     // up to 2 player ids; a player's position is their "seat"
    hands: [[], []],
    board: [],
    stage: Stage.PreFlop,
    turn: 0,
    round: 0,
    endReason: null, // showdown or left
  };
}

// A new shuffled deck each time. Cards that aren't dealt are never used.
function deal(game: Game): void {
  const deck = shuffledDeck();
  game.hands = [deck.splice(0, 2), deck.splice(0, 2)];
  game.board = deck.splice(0, 5);
  game.stage = Stage.PreFlop;
  game.turn = 0;
  game.round += 1;
  game.status = GameStatus.Playing;
  game.endReason = null;
}

export function addPlayer(game: Game, playerId: PlayerId): void {
  if (game.players.includes(playerId)) return;
  game.players.push(playerId);
  if (game.players.length === 2) deal(game);
}

// The current player checks. Seat 0 goes first in every stage, so the stage
// is over once seat 1 has checked too.
// Returns false if this player is not allowed to check right now.
export function check(game: Game, playerId: PlayerId): boolean {
  const seat = game.players.indexOf(playerId);
  if (game.status !== GameStatus.Playing || seat !== game.turn) return false;

  if (game.turn === 0) {
    game.turn = 1;
    return true;
  }

  game.turn = 0;
  game.stage = NEXT_STAGE[game.stage];
  if (game.stage === Stage.Showdown) {
    game.status = GameStatus.Finished;
    game.endReason = EndReason.Showdown;
  }
  return true;
}

// Deal again for the same two players, once a game is over.
export function restartGame(game: Game, playerId: PlayerId): boolean {
  if (!game.players.includes(playerId) || game.endReason !== EndReason.Showdown) return false;
  deal(game);
  return true;
}

export function removePlayer(game: Game, playerId: PlayerId): void {
  if (!game.players.includes(playerId)) return;
  if (game.status === GameStatus.Waiting) {
    game.players = game.players.filter((id) => id !== playerId);
  } else {
    game.status = GameStatus.Finished;
    game.endReason = EndReason.Left;
  }
}
