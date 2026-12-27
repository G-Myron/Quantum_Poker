import type { Hand } from "../types/game";
import CardView from "./CardView";

type Props = { name: string; side: "near" | "far"; hand: Hand; active: boolean };

export default function Seat({ name, side, hand, active }: Props) {
  const label = <p className={active ? "name active" : "name"}>{name}</p>;

  return (
    <section className={`seat ${side}`} aria-label={`${name}’s cards`}>
      {side === "far" && label}
      <div className="hand">
        {hand.map((card, i) => (
          // New cards get a new key, which plays the dealing animation.
          <CardView key={card ? card.rank + card.suit : i} card={card} />
        ))}
      </div>
      {side === "near" && label}
    </section>
  );
}
