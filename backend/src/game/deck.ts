import { randomInt } from "crypto";
import { Rank, Suit } from "../types/index.ts";
import type { Card } from "../types/index.ts";

const RANKS: readonly Rank[] = Object.values(Rank);
const SUITS: readonly Suit[] = Object.values(Suit);

// Create a deck of 52 cards and shuffle it (Fisher–Yates shuffle).
export function shuffledDeck(): Card[] {
  const deck: Card[] = SUITS.flatMap((suit) => RANKS.map((rank) => ({ rank, suit })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const current = deck[i];
    const random = deck[j];
    if (current === undefined || random === undefined) continue;
    deck[i] = random;
    deck[j] = current;
  }
  return deck;
}

export const isAceOfSpades = (card: Card): boolean =>
  card.rank === Rank.Ace && card.suit === Suit.Spades;
