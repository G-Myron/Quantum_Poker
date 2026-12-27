// The rules of the game. Nothing in this file knows about HTTP or sockets.
import { randomInt } from "node:crypto";

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = ["♠", "♥", "♦", "♣"];

// All 52 cards in random order (Fisher–Yates shuffle).
function shuffledDeck() {
  const deck = SUITS.flatMap((suit) => RANKS.map((rank) => ({ rank, suit })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// One game, going through: "waiting" -> "playing" -> "finished".
export function createGame() {
  return {
    status: "waiting",
    players: [],     // up to 2 socket ids; a player's position is their "seat"
    deck: [],        // secret: never sent to the browsers
    draws: [],       // [{ player: seat, cards: [card, card] }]
    turn: 0,         // seat that draws next
    endReason: null, // "ace" or "left"
  };
}

export function addPlayer(game, playerId) {
  game.players.push(playerId);
  if (game.players.length === 2) {
    game.deck = shuffledDeck();
    game.status = "playing";
  }
}

// Returns false if this player is not allowed to draw right now.
export function drawCard(game, playerId) {
  const seat = game.players.indexOf(playerId);
  if (game.status !== "playing" || seat !== game.turn) return false;

  const cards = [game.deck.pop(), game.deck.pop()]; // two per turn
  game.draws.push({ player: seat, cards });

  if (cards.some((card) => card.rank === "A" && card.suit === "♠")) {
    game.status = "finished";
    game.endReason = "ace";
  } else {
    game.turn = 1 - game.turn; // 0 -> 1 -> 0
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

// What ONE player may see. The opponent's cards are replaced by null here,
// on the server, so they never reach that player's browser.
export function publicState({ status, turn, draws, endReason }, seat) {
  return {
    status,
    turn,
    endReason,
    draws: draws.map(({ player, cards }) => ({
      player,
      cards: player === seat ? cards : cards.map(() => null),
    })),
  };
}
