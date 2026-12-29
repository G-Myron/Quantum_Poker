import type { Card } from "../types/game";
import CardView from "./CardView";

// null = face-down card, undefined = no card here (an empty place).
type Props = { cards: (Card | null | undefined)[]; className: string; label: string };

export default function CardRow({ cards, className, label }: Props) {
  return (
    <div className={`row ${className}`} role="group" aria-label={label}>
      {cards.map((card, i) =>
        card === undefined
          ? <span key={`empty-${i}`} className="card slot" />
          // Turning a card face up changes its key, which replays its animation.
          : <CardView key={`${i}-${card ? "up" : "down"}`} card={card} />)}
    </div>
  );
}
