
// What ONE player may see. The opponent's cards become null here,
// on the server, so they never reach that player's browser.
export function viewFor({ status, turn, endReason, deck, hands }, seat) {
  return {
    status,
    turn,
    endReason,
    you: seat,
    deckCount: deck.length,
    hands: hands.map((cards, owner) => (owner === seat ? cards : cards.map(() => null))),
  };
}
