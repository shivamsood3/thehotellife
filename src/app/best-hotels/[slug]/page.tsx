import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bestHotelsLists, getBestHotelsList, listedHotelId } from "@/content/best-hotels";
import { getHotel } from "@/content/hotels";
import { authorPath } from "@/content/authors";
import { hotelsComAffiliateLink, primaryBookingLink, type BookingLink as BookingDestination } from "@/lib/affiliate";
import Image from "next/image";
import PhotoHero from "@/components/PhotoHero";
import Title from "@/components/Title";
import BookingLink from "@/components/BookingLink";
import HotelComparison from "@/components/HotelComparison";
import JsonLd, {
  bestHotelsListSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/components/JsonLd";

const areaGuides: Record<string, { href: string; label: string }> = {
  london: { href: "/guides/where-to-stay-in-london", label: "where to stay in London" },
  "new-york": { href: "/guides/where-to-stay-in-new-york-first-visit", label: "where to stay in New York on a first visit" },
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

      <PhotoHero image={list.heroImage} alt={list.heroAlt ?? `The best hotels in ${list.destination}, ${list.country}`}>
        <h1 className="font-display text-5xl leading-[0.96] font-semibold tracking-[-0.035em] sm:text-7xl lg:text-8xl">
          {list.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-snug text-balance sm:text-xl">{list.dek}</p>
      </PhotoHero>

      {list.heroCredit && list.heroCreditUrl && (
        <p className="mt-2 text-xs text-ink-muted">
          Image: <a href={list.heroCreditUrl} target="_blank" rel="noopener noreferrer" className="underline">{list.heroCredit}</a>
        </p>
      )}

      <div className="mx-auto mt-12 max-w-3xl">
        <p className="mb-7 text-sm text-ink-muted">
          Selected by <Link href={authorPath("Zinnia Thapar")} className="font-semibold text-brass-deep hover:underline">Zinnia Thapar</Link> · Updated {list.updated}
        </p>
        <p className="mb-7 text-sm leading-relaxed text-ink-soft">
          The order weighs location, sense of place, the room decision and the compromises a guest should know before booking. Each hotel links to our full review. Hotels cannot buy a place in the ranking.
        </p>
        <div className="prose-editorial">
          {list.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {list.quickAnswer && (
          <section className="mt-10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              {list.slug === "goa" ? "The best Goa resorts—or a smaller hotel?" : "The short answer"}
            </h2>
            <p className="mt-4 text-xl leading-relaxed font-light text-ink">{list.quickAnswer}</p>
          </section>
        )}

        {list.shortcuts && (
          <section className="mt-12">
            <h2 className="font-display text-3xl font-semibold text-ink">Best for your trip</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {list.shortcuts.map((shortcut) => {
                const pick = list.hotels.find((hotel) => hotel.rank === shortcut.rank);
                return pick ? (
                  <div key={shortcut.label} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
                    <dt className="text-ink-soft">{shortcut.label}</dt>
                    <dd className="leading-snug text-ink-soft">
                      <a href={`#hotel-${pick.rank}`} className="text-lg font-semibold text-ink hover:text-brass-deep">{pick.name}</a>
                      <span className="mt-1 block">{shortcut.why}</span>
                    </dd>
                  </div>
                ) : null;
              })}
            </dl>
          </section>
        )}

        {list.slug === "udaipur" && (
          <p className="mt-8 text-sm leading-relaxed text-ink-soft">
            Two nights on Lake Pichola? <Link href="/guides/udaipur-taj-lake-palace-udaivilas-or-leela" className="font-semibold text-brass-deep hover:underline">Compare Taj Lake Palace, Udaivilas and The Leela Palace</Link> before choosing a room.
          </p>
        )}
        {list.slug === "destination-wedding-hotels-india" && (
          <p className="mt-8 text-sm leading-relaxed text-ink-soft">
            <Link href="/the-edit/udaipur-wedding-venues-rain-plan" className="font-semibold text-brass-deep hover:underline">Can you seat 150 guests indoors in Udaipur?</Link> We checked the banquet charts for a rainy wedding night.
          </p>
        )}
        {areaGuide && (
          <p className="mt-8 text-sm leading-relaxed text-ink-soft">
            Still deciding which part of {list.destination} suits your trip? Read our guide to <Link href={areaGuide.href} className="font-semibold text-brass-deep hover:underline">{areaGuide.label}</Link> before choosing a hotel.
          </p>
        )}


      </div>

      <HotelComparison list={list} />

      <div className="mx-auto max-w-3xl">
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-ink">
            {list.theme ? "Before choosing your wedding hotel" : "Before choosing your hotel"}
          </h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {list.planning.map((item) => (
              <div key={item.heading} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[14rem_1fr]">
                <h3 className="text-lg leading-snug font-semibold text-ink">
                  {item.heading}
                </h3>
                <p className="leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

      </div>

      <div className="mt-16 grid gap-x-16 lg:mt-24 lg:grid-cols-[17rem_minmax(0,1fr)] xl:gap-x-24">
        <nav aria-label="The list at a glance" className="lg:sticky lg:top-[calc(var(--nav-offset)+2rem)] lg:transition-[top] lg:duration-300 lg:self-start">
          <h2 className="font-semibold text-ink">The list at a glance</h2>
          <ol className="mt-4 columns-1 gap-x-8 sm:columns-2 lg:columns-1">
            {list.hotels.map((hotel) => (
              <li key={hotel.rank} className="break-inside-avoid">
                <a href={`#hotel-${hotel.rank}`} className="flex gap-3 py-1.5 leading-snug text-ink-soft hover:text-ink">
                  <span className="w-5 shrink-0 text-right font-semibold text-ink">{hotel.rank}</span>
                  {hotel.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-14 min-w-0 space-y-20 lg:mt-0 lg:space-y-28">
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
              className="scroll-mt-10"
            >
              {review && (
                <Link href={`/hotels/${review.slug}`} tabIndex={-1} aria-hidden="true" className="card-zoom relative mb-7 block aspect-[4/3] overflow-hidden bg-paper-2 sm:aspect-[16/9]">
                  <Image src={review.heroImage} alt="" fill className="object-cover" style={review.heroObjectPosition ? { objectPosition: review.heroObjectPosition } : undefined} sizes="(max-width: 1024px) 100vw, 900px" />
                </Link>
              )}
              <div className="grid grid-cols-[3.5rem_1fr] gap-x-4 sm:grid-cols-[7rem_1fr] sm:gap-x-6">
                <div className="font-display text-6xl leading-[0.85] font-light tracking-[-0.06em] text-ink sm:text-8xl">
                  {hotel.rank}
                </div>
                <div>
                  <h2 className="font-display text-3xl leading-none text-ink sm:text-5xl">
                    <Title>{hotel.name}</Title>
                  </h2>
                  <p className="mt-2 text-ink-soft">{hotel.location}</p>
                  <p className="text-ink-soft">{hotel.style}</p>
                </div>
                <div className="col-span-2 max-w-[44rem] sm:col-span-1 sm:col-start-2">
                  <p className="mt-5 text-xl leading-snug font-semibold text-ink">{hotel.bestFor}</p>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                    {hotel.description}
                  </p>
                  <div className="mt-5 border-t border-line pt-5">
                    <p className="leading-relaxed text-ink-soft">
                      <strong className="font-semibold text-ink">Know before booking:</strong>{" "}
                      {hotel.caveat}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {hotel.reviewSlug && (
                      <Link
                        href={`/hotels/${hotel.reviewSlug}`}
                        className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brass-deep"
                      >
                        Read The Hotel Life review
                      </Link>
                    )}
                    {!hotel.affiliateBooking && <a
                      href={hotel.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
                    >
                      Visit official site ↗
                    </a>}
                    {hotel.eventUrl && (
                      <a
                        href={hotel.eventUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
                      >
                        Enquire about events ↗
                      </a>
                    )}
                    {review?.status === "restoration" ? <p className="text-sm font-semibold">Closed for restoration</p> : <BookingLink
                      href={booking.url}
                      hotel={listedHotelId(hotel)}
                      network={booking.network}
                      tracked={booking.tracked}
                      placement="best-hotels-list"
                      className="rounded-full border border-brass-deep px-5 py-2.5 text-sm font-semibold text-brass-deep hover:bg-brass-deep hover:text-white"
                    >
                      {hotel.affiliateBooking ? `Book with ${hotel.affiliateBooking.network}` : booking.destinationType === "search" ? "Search partner availability" : booking.destinationType === "official" ? "Check direct availability" : "Compare rates"} ↗
                    </BookingLink>}
                  </div>
                </div>
              </div>
            </section>
          );})}
        </div>
      </div>

      <div className="mx-auto max-w-3xl">

        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold text-ink">
            {list.theme ? "Planning a destination wedding in India" : `Choosing a hotel in ${list.destination}`}
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {list.faq.map((item) => (
              <div key={item.question} className="py-7">
                <dt className="text-xl font-semibold text-ink">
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

        <div className="mt-12">
          <p className="text-sm leading-relaxed text-ink-soft">
            This list is independently selected and contains no paid placements.
            Some booking buttons use affiliate links to Hotels.com, Booking.com or IHG;
            The Hotel Life may earn a commission at no cost to you. Other official-site buttons
            are untracked. Paid
            relationships never determine inclusion or rank. Hotels evolve, so confirm
            current facilities and policies directly before booking. Read <Link href="/how-we-review" className="underline underline-offset-2 hover:text-ink">how we review and select hotels</Link>.
          </p>
        </div>

      </div>
    </article>
  );
}
