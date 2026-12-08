import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bestHotelsLists, getBestHotelsList } from "@/content/best-hotels";
import { getHotel } from "@/content/hotels";
import { authorPath } from "@/content/authors";
import { hotelsComAffiliateLink, primaryBookingLink, type BookingLink as BookingDestination } from "@/lib/affiliate";
import BookingLink from "@/components/BookingLink";
import JsonLd, {
  bestHotelsListSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/components/JsonLd";

const areaGuides: Record<string, { href: string; label: string }> = {
  singapore: { href: "/guides/where-to-stay-in-singapore", label: "where to stay in Singapore" },
  bangkok: { href: "/guides/where-to-stay-in-bangkok-river-or-city", label: "where to stay in Bangkok" },
  "hong-kong": { href: "/guides/where-to-stay-in-hong-kong", label: "where to stay in Hong Kong" },
  goa: { href: "/guides/where-to-stay-in-goa", label: "where to stay in Goa" },
};

export function generateStaticParams() {
  return bestHotelsLists.map((list) => ({ slug: list.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const list = getBestHotelsList(slug);
  if (!list) return { title: "Not found" };
  const place = list.slug === "hong-kong" || list.country === list.destination
    ? list.destination
    : `${list.destination}, ${list.country}`;

  return {
    title: list.searchTitle ?? `10 Best Hotels in ${place} (2026)`,
    description: list.searchDescription ?? list.dek,
    alternates: { canonical: `/best-hotels/${list.slug}` },
    keywords: list.theme ? [
      "best destination wedding venues in India",
      "best wedding hotels in India",
      "luxury destination wedding hotels India",
      "palace wedding venues India",
    ] : [
      `best hotels in ${list.destination}`,
      `luxury hotels in ${list.destination}`,
      `where to stay in ${list.destination}`,
      `${list.destination} hotels`,
    ],
    openGraph: {
      title: list.title,
      description: list.dek,
      type: "article",
      url: `/best-hotels/${list.slug}`,
      images: [{ url: list.heroImage, alt: list.heroAlt ?? `The best hotels in ${place}` }],
      modifiedTime: list.updatedISO,
      authors: ["Zinnia Thapar"],
    },
    twitter: { card: "summary_large_image", title: list.title, description: list.searchDescription ?? list.dek, images: [list.heroImage] },
  };
}

export default async function BestHotelsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const list = getBestHotelsList(slug);
  if (!list) notFound();
  const areaGuide = areaGuides[list.slug];
  const relatedSlugs = list.theme ? ["udaipur", "jodhpur", "jaipur", "goa"]
    : list.slug === "udaipur" || list.slug === "jodhpur"
      ? ["destination-wedding-hotels-india", list.slug === "udaipur" ? "jodhpur" : "udaipur"]
      : [];

  return (
    <article className="pb-8">
      <JsonLd data={bestHotelsListSchema(list)} />
      <JsonLd data={faqSchema(list.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Best Hotels", path: "/best-hotels" },
          { name: list.destination, path: `/best-hotels/${list.slug}` },
        ])}
      />

      <header className="mt-8">
        <div className="relative h-[34rem] w-full overflow-hidden rounded-md sm:h-auto sm:min-h-[28rem] sm:aspect-[16/8]">
          <Image
            src={list.heroImage}
            alt={list.heroAlt ?? `The best hotels in ${list.destination}, ${list.country}`}
            fill
            preload
            className="object-cover"
            sizes="100vw"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white sm:p-10 lg:p-14">
            <span className="eyebrow eyebrow-hero">The Hotel Life Shortlist · Updated {list.updated}</span>
            <h1 className="font-display mt-3 max-w-4xl text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
              {list.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              {list.dek}
            </p>
          </div>
        </div>
      </header>

      {list.heroCredit && list.heroCreditUrl && (
        <p className="mt-2 text-xs text-ink-muted">
          Image: <a href={list.heroCreditUrl} target="_blank" rel="noopener noreferrer" className="underline">{list.heroCredit}</a>
        </p>
      )}

      <div className="mx-auto mt-12 max-w-4xl">
        <p className="mb-7 text-sm text-ink-muted">
          Selected by <Link href={authorPath("Zinnia Thapar")} className="font-semibold text-brass-deep hover:underline">Zinnia Thapar</Link> · Updated {list.updated}
        </p>
        <p className="mb-7 border-l-2 border-brass pl-4 text-sm leading-relaxed text-ink-soft">
          The order weighs location, sense of place, the room decision and the compromises a guest should know before booking. A linked The Hotel Life review gives our fuller account of a stay; an entry without one is a shortlist recommendation, not a published hotel review. Hotels cannot buy a place in the ranking.
        </p>
        <div className="prose-editorial">
          {list.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {list.quickAnswer && (
          <section className="mt-9 border-l-2 border-brass bg-paper-2 px-6 py-5 sm:px-8">
            <h2 className="font-display text-2xl font-medium text-ink">
              {list.slug === "goa" ? "The best Goa resorts—or a smaller hotel?" : "The short answer"}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{list.quickAnswer}</p>
          </section>
        )}

        {areaGuide && (
          <p className="mt-8 text-sm leading-relaxed text-ink-soft">
            Still deciding which part of {list.destination} suits your trip? Read our guide to <Link href={areaGuide.href} className="font-semibold text-brass-deep hover:underline">{areaGuide.label}</Link> before choosing a hotel.
          </p>
        )}

        <aside className="mt-10 rounded-md border border-line bg-paper-2 p-6 sm:p-8">
          <h2 className="eyebrow">The list at a glance</h2>
          <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {list.hotels.map((hotel) => (
              <li key={hotel.rank}>
                <a
                  href={`#hotel-${hotel.rank}`}
                  className="flex gap-3 text-sm text-ink-soft hover:text-brass-deep"
                >
                  <span className="font-semibold text-brass-deep">{hotel.rank}.</span>
                  <span><span className="font-medium text-ink">{hotel.name}</span><span className="block text-xs text-ink-muted">{hotel.bestFor}</span></span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <section className="mt-14">
          <span className="eyebrow">{list.theme ? "Plan the celebration" : "Plan the stay"}</span>
          <h2 className="font-display mt-2 text-3xl font-medium text-ink">
            {list.theme ? "Before choosing your wedding hotel" : "Before choosing your hotel"}
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {list.planning.map((item) => (
              <div key={item.heading} className="rounded-md border border-line bg-white p-6">
                <h3 className="font-display text-xl font-medium leading-snug text-ink">
                  {item.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-line">
          {list.hotels.map((hotel) => {
            const review = hotel.reviewSlug ? getHotel(hotel.reviewSlug) : undefined;
            const booking: BookingDestination = hotel.affiliateBooking ? {
              url: hotel.affiliateBooking.url,
              network: hotel.affiliateBooking.network,
              tracked: true,
              destinationType: "property",
            } : review ? primaryBookingLink(review) : hotelsComAffiliateLink({
              slug: hotel.reviewSlug ?? `${list.slug}-${hotel.rank}`,
              name: hotel.name,
              city: hotel.city ?? list.destination,
            });
            return (
            <section
              key={hotel.rank}
              id={`hotel-${hotel.rank}`}
              className="scroll-mt-28 border-b border-line py-12"
            >
              <div className="grid gap-5 sm:grid-cols-[4.5rem_1fr]">
                <div className="font-display text-5xl font-medium text-brass/70">
                  {String(hotel.rank).padStart(2, "0")}
                </div>
                <div>
                  <span className="eyebrow">{hotel.location}</span>
                  <h2 className="font-display mt-2 text-3xl font-medium text-ink sm:text-4xl">
                    {hotel.name}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-widest text-ink-muted">
                    <span className="rounded-full border border-line px-3 py-1.5">
                      Best for: {hotel.bestFor}
                    </span>
                    <span className="rounded-full border border-line px-3 py-1.5">
                      {hotel.style}
                    </span>
                  </div>
                  <p className="mt-6 text-[1.05rem] leading-8 text-ink-soft">
                    {hotel.description}
                  </p>
                  <div className="mt-6 border-l-2 border-brass pl-5">
                    <p className="text-sm leading-relaxed text-ink-soft">
                      <strong className="font-semibold text-ink">Know before booking:</strong>{" "}
                      {hotel.caveat}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {hotel.reviewSlug && (
                      <Link
                        href={`/hotels/${hotel.reviewSlug}`}
                        className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-paper hover:bg-brass-deep"
                      >
                        Read The Hotel Life review
                      </Link>
                    )}
                    {!hotel.affiliateBooking && <a
                      href={hotel.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-ink hover:bg-ink hover:text-paper"
                    >
                      Visit official site ↗
                    </a>}
                    {hotel.eventUrl && (
                      <a
                        href={hotel.eventUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-ink hover:bg-ink hover:text-paper"
                      >
                        Enquire about events ↗
                      </a>
                    )}
                    {review?.status === "restoration" ? <p className="text-sm font-semibold">Closed for restoration</p> : <BookingLink
                      href={booking.url}
                      hotel={hotel.name}
                      network={booking.network}
                      tracked={booking.tracked}
                      placement="best-hotels-list"
                      className="rounded-full border border-brass-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-brass-deep hover:bg-brass-deep hover:text-white"
                    >
                      {hotel.affiliateBooking ? `Book with ${hotel.affiliateBooking.network}` : booking.destinationType === "search" ? "Search partner availability" : booking.destinationType === "official" ? "Check direct availability" : "Compare rates"} ↗
                    </BookingLink>}
                  </div>
                </div>
              </div>
            </section>
          );})}
        </section>

        <section className="mt-16">
          <span className="eyebrow">Questions, answered</span>
          <h2 className="font-display mt-2 text-3xl font-medium text-ink">
            {list.theme ? "Planning a destination wedding in India" : `Choosing a hotel in ${list.destination}`}
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {list.faq.map((item) => (
              <div key={item.question} className="py-7">
                <dt className="font-display text-xl font-medium text-ink">
                  {item.question}
                </dt>
                <dd className="mt-3 leading-relaxed text-ink-soft">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {relatedSlugs.length > 0 && (
          <nav aria-label="Related hotel shortlists" className="mt-12 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-medium text-ink">Continue exploring</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedSlugs.map((relatedSlug) => {
                const related = getBestHotelsList(relatedSlug);
                return related ? (
                  <Link key={relatedSlug} href={`/best-hotels/${relatedSlug}`} className="rounded-full border border-line px-4 py-2 text-sm text-brass-deep hover:border-brass-deep">
                    {related.cardTitle ?? `Best hotels in ${related.destination}`} →
                  </Link>
                ) : null;
              })}
            </div>
          </nav>
        )}

        <div className="mt-12 rounded-md bg-ink p-7 text-paper sm:p-9">
          <p className="eyebrow text-paper/50">Editorial note</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paper/70">
            This list is independently selected and contains no paid placements.
            Some booking buttons use affiliate links to Hotels.com, Booking.com or IHG;
            The Hotel Life may earn a commission at no cost to you. Other official-site buttons
            are untracked. Paid
            relationships never determine inclusion or rank. Hotels evolve, so confirm
            current facilities and policies directly before booking. Read <Link href="/how-we-review" className="underline underline-offset-2 hover:text-white">how we review and select hotels</Link>.
          </p>
        </div>

        <div className="mt-14 text-center">
          <Link href="/best-hotels" className="text-sm font-semibold text-brass-deep hover:underline">
            ← All best-hotel lists
          </Link>
        </div>
      </div>
    </article>
  );
}
