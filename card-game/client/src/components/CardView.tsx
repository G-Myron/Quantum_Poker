import type { Card } from "../types/game";

type Props = {
  card?: Card | null; // a card, null = face down, undefined = empty slot
  large?: boolean;
};

export default function CardView({ card, large }: Props) {
  const size = large ? "card large" : "card";

  if (card === undefined) return <span className={`${size} empty`} />;
  if (card === null) return <span className={`${size} back`} role="img" aria-label="Face-down card" />;

  const red = card.suit === "♥" || card.suit === "♦";
  return <span className={red ? `${size} red` : size}>{card.rank}{card.suit}</span>;
}
