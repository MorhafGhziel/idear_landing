/** The twelve-column hairline scaffold, drawn behind a section's content. */
export default function GridLines({ onInk = false }: { onInk?: boolean }) {
  return (
    <div className={`grid-lines${onInk ? " grid-lines--ink" : ""}`} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
