import { GameStatus, Stage, type GameState } from "../types/game";
import CardRow from "./CardRow";

// Top to bottom: friend's hand, the table, your hand.
export default function Table({ game }: { game: GameState | null }) {
  const you = game?.you ?? 0;
  const yourCards = game?.hands[you] ?? [];
  const friendCards = game?.hands[you === 0 ? 1 : 0] ?? [];
  const showdown = game?.stage === Stage.Showdown;
  const playing = game?.status === GameStatus.Playing;
  const yourTurn = playing && game.turn === you;

  // Cards are held off the table until the showdown puts them on it.
  const placed = (cards: typeof yourCards) => (showdown ? cards : [undefined, undefined]);
  const held = (cards: typeof yourCards) => (showdown ? [] : cards);

  return (
    // A new round gets a new key, so the cards are dealt again.
    <div key={game?.round}>
      <p className={playing && !yourTurn ? "name active" : "name"}>Friend</p>
      <CardRow className="hand far" label="Friend’s hand" cards={held(friendCards)} />

      <div className="table">
        <CardRow className="placed far" label="Friend’s revealed cards" cards={placed(friendCards)} />
        <CardRow className="board" label="Table cards"
          cards={game?.board.length ? game.board : Array(5).fill(undefined)} />
        <CardRow className="placed near" label="Your revealed cards" cards={placed(yourCards)} />
      </div>

      <CardRow className="hand near" label="Your hand, only you can see it" cards={held(yourCards)} />
      <p className={yourTurn ? "name active" : "name"}>Your hand</p>
    </div>
  );
}
