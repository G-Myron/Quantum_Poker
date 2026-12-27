import type { Card } from "../types/game";

// The face of one card. Without a card, it draws the empty slot.
export default function CardView({ card, large }: { card?: Card; large?: boolean }) {
  const red = card?.suit === "♥" || card?.suit === "♦";
  const classes = ["card", large && "large", red && "red", !card && "empty"];

  return (
    <span className={classes.filter(Boolean).join(" ")}>
      {card ? card.rank + card.suit : ""}
    </span>
  );
}
