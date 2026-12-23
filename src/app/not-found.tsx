import Link from "next/link";
import { HangerMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-[64vh] items-center justify-center py-14 sm:py-20">
      <section className="w-full max-w-3xl text-center">
        <HangerMark height={54} className="mx-auto" title="The Hotel Life" />
        <h1 className="font-display mt-8 text-5xl leading-[0.96] tracking-[-0.035em] text-ink sm:text-7xl"><span className="font-light">This room </span><span className="font-semibold">cannot be found</span></h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
          The page may have checked out, moved elsewhere, or never existed. Let us point you towards a stay that is very much worth finding.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper hover:bg-brass-deep">Return home</Link>
          <Link href="/search" className="rounded-full border border-ink px-7 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-paper">Search the journal</Link>
        </div>
      </section>
    </div>
  );
}
