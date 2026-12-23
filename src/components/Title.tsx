/**
 * Sets a name the way the wordmark is set: a leading article in Light, the
 * rest in SemiBold ("The" / "Hotel Life", "The" / "Johri").
 */
export default function Title({ children }: { children: string }) {
  const match = children.match(/^(The|A|An)\s+(.+)$/);
  if (!match) return <span className="font-semibold">{children}</span>;
  return (
    <>
      <span className="font-light">{match[1]} </span>
      <span className="font-semibold">{match[2]}</span>
    </>
  );
}
