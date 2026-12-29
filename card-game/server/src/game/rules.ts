import { shuffledDeck, isAceOfSpades } from "./deck.ts";
import type { Game, PlayerId, Seat } from "../types/index.ts";

// One game, going through: "waiting" -> "playing" -> "finished".
export function createGame(): Game {
  return {
    status: "waiting",
    players: [],        // up to 2 socket ids; a player's position is their "seat"
    deck: shuffledDeck(), // secret: never sent to the browsers
    hands: [[], []],    // the cards each seat is holding now
    turn: 0,            // seat that draws next
    endReason: null,    // "ace" or "left"
  };
}

export function addPlayer(game: Game, playerId: PlayerId): void {
  game.players.push(playerId);
  if (game.players.length === 2) game.status = "playing";
}

// Returns false if this player is not allowed to draw right now.
export function drawCards(game: Game, playerId: PlayerId): boolean {
  const seat = game.players.indexOf(playerId);
  if (game.status !== "playing" || seat !== game.turn) return false;

  const first = game.deck.pop();
  const second = game.deck.pop();
  if (first === undefined || second === undefined) return false;
  game.hands[seat] = [first, second]; // replaces the old hand

  if (game.hands[seat].some(isAceOfSpades)) {
    game.status = "finished";
    game.endReason = "ace";
  } else {
    game.turn = game.turn === 0 ? 1 : 0;
  }
  return true;
}

export function removePlayer(game: Game, playerId: PlayerId): void {
  if (game.status === "waiting") {
    game.players = game.players.filter((id) => id !== playerId);
  } else if (game.status === "playing") {
    game.status = "finished";
    game.endReason = "left";
  }
}
