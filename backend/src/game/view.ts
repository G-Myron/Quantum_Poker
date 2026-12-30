import { BOARD_CARDS_SHOWN } from "./stages.ts";
import { Stage } from "../types/index.ts";
import type { Card, Game, GameView, HiddenHand, Seat } from "../types/index.ts";

// What ONE player may see. Hidden cards become null here,
// on the backend, so they never reach that player's browser.

// The first "shown" cards are face up, the rest are hidden.
const faceUp = (cards: Card[], shown: number): HiddenHand =>
  cards.map((card, i) => (i < shown ? card : null));

export function viewFor({ status, stage, turn, endReason, hands, board, round }: Game, seat: Seat): GameView {
  // You always see your own cards. Your friend's stay hidden until the showdown.
  const hand = (owner: Seat): HiddenHand =>
    faceUp(hands[owner], owner === seat || stage === Stage.Showdown ? 2 : 0);

  return {
    status,
    stage,
    turn,
    endReason,
    round,
    you: seat,
    hands: [hand(0), hand(1)],
    board: faceUp(board, BOARD_CARDS_SHOWN[stage]),
  };
}
