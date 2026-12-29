export default function Deck({ count }: { count: number }) {
  return (
    <div className="deck">
      <span className="card back stack" />
      <p>{count} cards</p>
    </div>
  );
}
