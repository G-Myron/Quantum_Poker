// The rules of the game. No networking here.
import { shuffledDeck, isAceOfSpades } from "./deck.js";

// One game, going through: "waiting" -> "playing" -> "finished".
export function createGame() {
  return {
    status: "waiting",
    players: [],        // up to 2 socket ids; a player's position is their "seat"
    deck: shuffledDeck(), // secret: never sent to the browsers
    hands: [[], []],    // the cards each seat is holding now
    turn: 0,            // seat that draws next
    endReason: null,    // "ace" or "left"
  };
}

export function addPlayer(game, playerId) {
  game.players.push(playerId);
  if (game.players.length === 2) game.status = "playing";
}

// Returns false if this player is not allowed to draw right now.
export function drawCards(game, playerId) {
  const seat = game.players.indexOf(playerId);
  if (game.status !== "playing" || seat !== game.turn) return false;

  game.hands[seat] = [game.deck.pop(), game.deck.pop()]; // replaces the old hand

  if (game.hands[seat].some(isAceOfSpades)) {
    game.status = "finished";
    game.endReason = "ace";
  } else {
    game.turn = 1 - game.turn;
  }
  return true;
}

export function removePlayer(game, playerId) {
  if (game.status === "waiting") {
    game.players = game.players.filter((id) => id !== playerId);
  } else if (game.status === "playing") {
    game.status = "finished";
    game.endReason = "left";
  }
}
