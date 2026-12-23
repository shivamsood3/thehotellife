import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { hotels } from "@/content/hotels";
import { guides } from "@/content/guides";
import { bestHotelsLists } from "@/content/best-hotels";

export const metadata: Metadata = {
  alternates: { canonical: "/advertise" },
  title: "Advertise",
  description:
    "Reach an affluent, high-intent travel audience. Display, sponsorship and newsletter formats on The Hotel Life.",
};

/**
 * Counted from the published content rather than typed in. The figures here had
 * drifted a long way behind the site, which is the last thing a rate card should
 * do, so they are now derived and cannot go stale again.
 */
const stats = [
  { value: `${hotels.length}`, label: "Hotel reviews" },
  { value: `${guides.length}`, label: "Travel guides" },
  { value: `${bestHotelsLists.length}`, label: "Ranked city lists" },
  { value: `${new Set(hotels.map((hotel) => hotel.country)).size}`, label: "Countries covered" },
];

const formats = [
  {
    name: "Leaderboard Takeover",
    partner: "A prominent placement for a clearly identified advertising partner",
    spec: "970 × 90 · selected high-visibility sections",
    body: "Our most visible unit, positioned above the masthead across selected editorial sections. Each creative scrolls naturally with the page, with page-family exclusivity available by arrangement.",
    price: "from $650 / mo",
  },
  {
    name: "Side Rail Skyscraper",
    partner: "as run by Antialias",
    spec: "300 × 600 · article & index pages",
    body: "A tall, high-impact canvas positioned beside our editorial and integrated into the reading flow. Ideal for brand storytelling and campaign creative.",
    price: "from $450 / mo",
  },
  {
    name: "In-Feed & In-Article Display",
    partner: "Sold direct",
    spec: "Responsive · native placements",
    body: "Contextual units woven between our reviews and guides. Sold direct only: we run no programmatic advertising, so your campaign never sits beside an arbitrage ad or a competitor.",
    price: "from $6 CPM",
  },
  {
    name: "Sponsored Review",
    partner: "Editorial partnership",
    spec: "Full guide · clearly labelled",
    body: "A complete, honest, professionally written review of your property, clearly marked as a partnership. We only accept hotels we'd genuinely recommend.",
    price: "from $900",
  },
  ...(process.env.NEWSLETTER_ENABLED === "true" ? [{
    name: "Newsletter Sponsorship",
    partner: "The Concierge, monthly",
    spec: "Growing opt-in audience · monthly placement",
    body: "A dedicated placement in our monthly edition, in front of an engaged, travel-focused audience that has expressly asked to hear from us.",
    price: "from $350 / send",
  }] : []),
];

export default function Advertise() {
  return (
    <div className="pb-8">
      <PageHeader light="Reach travellers as they decide" bold="where to spend">
        <p>
          The Hotel Life reaches an affluent, high-intent audience actively planning
          luxury travel, and trusting us to tell them where to go.
        </p>
      </PageHeader>

      <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-8 border-y border-line py-10 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse text-center">
            <dt className="mt-2 text-sm text-ink-soft">{s.label}</dt>
            <dd className="font-display text-5xl leading-none font-light tracking-[-0.04em] text-ink sm:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      {/* Formats */}
      <section className="mt-20">
        <SectionHeading light="Formats and" bold="placements" />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          From high-impact sitewide takeovers to native, contextual display. All rates are
          indicative, and we&apos;ll build a package around your campaign.
        </p>

        <div className="mt-8 divide-y divide-line border-y border-line">
          {formats.map((f) => (
            <div
              key={f.name}
              className="grid gap-4 py-8 sm:grid-cols-[1.4fr_2fr_9rem] sm:gap-10"
            >
              <div>
                <h3 className="font-display text-2xl leading-tight font-semibold text-ink">{f.name}</h3>
                <p className="mt-2 text-sm text-ink-soft">
                  {f.partner}
                </p>
                <p className="mt-1 text-sm text-ink-soft">{f.spec}</p>
              </div>
              <p className="leading-relaxed text-ink-soft">{f.body}</p>
              <div className="text-sm font-semibold text-ink sm:text-right">{f.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-20 max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Request the full media kit
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-ink-soft">
          Email us with a note about your brand and campaign, and we&apos;ll
          send audience data, rates and availability within 48 hours.
        </p>
        <a
          href="mailto:shiv@hacococapital.com?subject=The%20Hotel%20Life%20media%20kit"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3 text-sm font-semibold text-paper transition-colors hover:bg-brass-deep"
        >
          Email shiv@hacococapital.com
        </a>
      </section>
    </div>
  );
}
