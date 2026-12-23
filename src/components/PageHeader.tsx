/** Centred opening for index and utility pages that lead with words. */
export default function PageHeader({
  light,
  bold,
  children,
}: {
  light?: string;
  bold: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-4xl pt-14 text-center lg:pt-20">
      <h1 className="font-display text-5xl leading-[0.96] tracking-[-0.035em] text-ink sm:text-7xl">
        {light && <span className="font-light">{light} </span>}
        <span className="font-semibold">{bold}</span>
      </h1>
      {children && <div className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft">{children}</div>}
    </header>
  );
}
