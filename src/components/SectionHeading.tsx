import Link from "next/link";

/** Section title in the wordmark's two weights, with an optional onward link. */
export default function SectionHeading({
  light,
  bold,
  href,
  link,
}: {
  light?: string;
  bold: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-6xl">
        {light && <span className="font-light">{light} </span>}
        <span className="font-semibold">{bold}</span>
      </h2>
      {href && link && (
        <Link href={href} className="font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-brass-deep">
          {link}
        </Link>
      )}
    </div>
  );
}
