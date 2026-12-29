import type { Game, GameView, HiddenHand, Seat } from "../types/index.ts";

// What ONE player may see. The opponent's cards become null here,
// on the backend, so they never reach that player's browser.

function hiddenHand(cards: GameView["hands"][number], viewerSeat: Seat, ownerSeat: Seat): HiddenHand {
  return ownerSeat === viewerSeat ? cards : cards.map(() => null);
}

export function viewFor({ status, turn, endReason, deck, hands }: Game, seat: Seat): GameView {
  return {
    status,
    turn,
    endReason,
    you: seat,
    deckCount: deck.length,
    hands: [hiddenHand(hands[0], seat, 0), hiddenHand(hands[1], seat, 1)],
  };
}
