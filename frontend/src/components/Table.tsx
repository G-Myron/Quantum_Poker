import { useRef } from "react";
import type { GameState, Seat as SeatNumber } from "../types/game";
import Deck from "./Deck";
import Seat from "./Seat";

export default function Table({ game }: { game: GameState | null }) {
  const you = game?.you ?? 0;
  const friend: SeatNumber = you === 0 ? 1 : 0;
  const playing = game?.status === "playing";

  // Face-down cards all look alike, so count the friend's draws to replay their deal.
  const friendDraws = useRef({ deck: 52, count: 0 });
  if (game && game.deckCount < friendDraws.current.deck) {
    const drawer = game.status === "playing" ? 1 - game.turn : game.turn;
    friendDraws.current = {
      deck: game.deckCount,
      count: friendDraws.current.count + (drawer === friend ? 1 : 0),
    };
  }

  return (
    <div className="table">
      <Seat key={`far-${friendDraws.current.count}`} name="Friend" side="far"
        hand={game?.hands[friend] ?? []} active={playing && game.turn === friend} />
      <Deck count={game?.deckCount ?? 52} />
      <Seat name="You" side="near"
        hand={game?.hands[you] ?? []} active={playing && game.turn === you} />
    </div>
  );
}
