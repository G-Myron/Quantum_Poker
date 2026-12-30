import { Suit, type Card } from "../types/game";

// null = face down
export default function CardView({ card }: { card: Card | null }) {
  if (card === null) return <span className="card back" role="img" aria-label="Face-down card" />;

  const red = card.suit === Suit.Hearts || card.suit === Suit.Diamonds;
  return <span className={red ? "card red" : "card"}>{card.rank}{card.suit}</span>;
}
