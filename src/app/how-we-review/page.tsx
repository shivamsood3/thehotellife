import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/how-we-review" },
  title: "How We Review",
  description:
    "How The Hotel Life turns personal hotel experiences into accountable reviews, with named writers, practical fact checks and clearly explained ratings.",
};

const criteria = [
  {
    title: "The Room",
    body: "Space, light, bed and bathroom, soundproofing, the small details of comfort, and, crucially, the gap between the entry-level room and the suite the press shots always show.",
  },
  {
    title: "Sense of Place",
    body: "Does the hotel feel like it could only exist here? We reward architecture, design and food that reflect their setting, and mark down anonymous international gloss.",
  },
  {
    title: "Service",
    body: "Warmth, accuracy and the handling of requests or problems. A service judgement should describe the specific interaction that supports it.",
  },
  {
    title: "Food & Drink",
    body: "Breakfast, restaurants and bars should be assessed from the meals and venues the writer actually tried. A restaurant listing alone is not a dining review.",
  },
  {
    title: "The Extras",
    body: "Spa, pool, grounds, and the signature experiences: the things that turn a good night's sleep into a reason to travel.",
  },
  {
    title: "Value",
    body: "Not whether it's cheap, because almost nothing we cover is, but whether the price is honest for what you actually get.",
  },
];

export default function HowWeReview() {
  return (
    <div className="pb-8">
      <header className="mt-10 max-w-2xl">
        <span className="eyebrow">Our Methodology</span>
        <h1 className="font-display mt-2 text-4xl font-medium leading-tight text-ink sm:text-5xl">
          How We Review
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          We consider the same six questions in every hotel review. Some reviews carry
          an overall rating; the written verdict remains the clearest account of why.
        </p>
      </header>

      <div className="rule-brass mt-8 w-full" />

      {/* Process */}
      <div className="mx-auto mt-12 max-w-2xl">
        <div className="prose-editorial">
          <h2>Experience and research have different jobs</h2>
          <p>A named writer owns each verdict. Stay observations should be distinguished from researched hotel facts and booking advice. Publication dates are not stay dates: the publisher confirms archive stays across 2024–2026, but individual stay details are not yet documented on every page.</p>
          <p>Our <Link href="/editorial-standards">editorial standards</Link> set out the evidence required for stay disclosures, corrections and commercial relationships. We are reviewing the archive against those standards.</p>
          <h2>We pay attention to the ordinary moments</h2>
          <p>
            The useful evidence is rarely found in a staged tour. It is in the quality of sleep,
            the light in the room, breakfast when the dining room is busy, the ease of asking
            for help and whether service retains its warmth after the ceremonial welcome is
            over. We consider the celebrated spaces, but also the corridors, transfers, bills,
            acoustics and small acts of care that determine how a hotel actually feels to use.
          </p>
          <h2>Experience leads; facts are checked</h2>
          <p>
            A personal judgement and a changeable hotel fact are different things. Practical details such as room categories, restaurants, facilities,
            access and renovation status should be checked against primary hotel sources.
            Where a page includes sources and a fact-check date, these identify its research basis. Those checks support the writing; they do not
            replace the experience or turn hotel marketing into our opinion.
          </p>
          <h2>Commercial relationships do not edit the verdict</h2>
          <p>
            A hosted or complimentary stay must be disclosed on the review; archive pages without payment details should not be assumed to describe self-funded stays.
            Affiliate booking links are commercial links, not editorial evidence, and never
            alter a verdict. We do not publish undated sample rates as current prices.
            Where an overall rating appears, it is an editorial judgement out of five,
            informed by the six questions below and shown to one decimal place. It is
            not a mathematical average of six published sub-scores. A review without a
            rating has no numerical score; its recommendation is in the prose.
          </p>
        </div>
      </div>

      {/* Scoring */}
      <section className="mt-14">
        <div className="border-b border-line pb-4">
          <span className="eyebrow">The Score</span>
          <h2 className="font-display mt-1 text-3xl font-medium text-ink">
            Six questions behind each verdict
          </h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {criteria.map((c) => (
            <div key={c.title} className="rounded-md border border-line bg-white p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-medium text-ink">{c.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-2xl text-center">
        <p className="font-display text-2xl font-medium leading-snug text-ink">
          A five-star score isn&apos;t about price. It&apos;s about a hotel doing exactly
          what it sets out to do, flawlessly, and leaving you longing to return.
        </p>
        <Link
          href="/hotels"
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-widest text-paper transition-colors hover:bg-brass-deep"
        >
          See the reviews →
        </Link>
      </section>
    </div>
  );
}
