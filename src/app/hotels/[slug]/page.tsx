import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hotels, getHotel, getRelated, type Hotel } from "@/content/hotels";
import HotelCard from "@/components/HotelCard";
import { primaryBookingLink } from "@/lib/affiliate";
import ShareWhatsApp from "@/components/ShareWhatsApp";
import BookingLink from "@/components/BookingLink";
import JsonLd, { hotelReviewSchema, breadcrumbSchema, faqSchema, editorialDateToISO } from "@/components/JsonLd";
import { authorPath } from "@/content/authors";
import SplitHero from "@/components/SplitHero";
import Title from "@/components/Title";
import EditorialReferences from "@/components/EditorialReferences";
import { bestHotelsLists } from "@/content/best-hotels";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehotellife.com";

export function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }));
}

/**
 * The place label to append to a review's title and description, or null
 * when the hotel's own name already carries it.
 *
 * "Aman Tokyo" needs no city, and the postal city of a rural property is
 * often neither searched nor recognisable ("Six Senses Fort Barwara" sits
 * in Chauth ka Barwara). Substituting the country in those cases reads
 * worse than saying nothing, so return null and let the name stand alone.
 */
function placeLabel(hotel: Hotel): string | null {
  const name = hotel.name.toLowerCase();
  const cityRepeatsName = hotel.city
    .toLowerCase()
    .split(/\s+/)
    .some((token) => token.length > 3 && name.includes(token));
  return cityRepeatsName ? null : hotel.city;
}

/**
 * Search-facing title for a review.
 *
 * Readers type "<hotel name> review" far more often than they type the
 * settlement a property sits in, and Google renders only ~60 characters
 * before truncating. The previous pattern spent that budget on the postal
 * city; lead with the name and the intent word instead, and add a place
 * only when it is both distinct from the name and short enough to fit.
 */
function reviewTitle(hotel: Hotel): string {
  const base = `${hotel.name} Review`;
  const place = placeLabel(hotel);
  if (!place) return base;
  const withPlace = `${base}: ${place}`;
  // The " · The Hotel Life" suffix costs 17 of the ~60 characters shown.
  return withPlace.length <= 43 ? withPlace : base;
}

/**
 * Description written to earn the click rather than to read well in a CMS.
 * The editorial excerpt stays on OpenGraph, where a browsing audience wants
 * voice; a search result wants the decision: score, what the page settles,
 * and the number the reader is weighing.
 */
function reviewDescription(hotel: Hotel): string {
  if (hotel.rating === undefined || hotel.priceFrom === undefined) return hotel.excerpt;
  const place = placeLabel(hotel);
  const subject = place ? `${hotel.name}, ${place}` : hotel.name;
  const rate = `$${hotel.priceFrom.toLocaleString()}`;
  const full = `Our ${hotel.rating}/5 review of ${subject}: which room to book, where it falls short, and whether it earns ${rate} a night.`;
  if (full.length <= 158) return full;
  return `Our ${hotel.rating}/5 review of ${hotel.name}: which room to book, where it falls short, and whether it earns ${rate} a night.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) return { title: "Not found" };
  return {
    title: reviewTitle(hotel),
    alternates: { canonical: `/hotels/${hotel.slug}` },
    description: reviewDescription(hotel),
    keywords: [hotel.name, `${hotel.name} review`, `luxury hotels in ${hotel.city}`, `where to stay in ${hotel.city}`],
    openGraph: {
      title: `${hotel.name} · The Hotel Life`,
      description: hotel.excerpt,
      type: "article",
      url: `/hotels/${hotel.slug}`,
      publishedTime: editorialDateToISO(hotel.year),
      modifiedTime: editorialDateToISO(hotel.updated ?? hotel.factChecked ?? hotel.year),
      authors: [hotel.author ?? "Zinnia Thapar"],
      images: [{ url: hotel.heroImage, alt: hotel.imageAlt ?? `${hotel.name} in ${hotel.city}` }],
    },
    twitter: { card: "summary_large_image", title: `${hotel.name}: Hotel Review`, description: hotel.excerpt, images: [hotel.heroImage] },
  };
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) notFound();

  const related = getRelated(slug);
  const shortlist = bestHotelsLists.find((list) =>
    list.hotels.some((entry) => entry.reviewSlug === hotel.slug),
  );
  const booking = primaryBookingLink(hotel);
  const bookingLabel = booking.destinationType === "search" ? "Search partner availability" : "Check availability";
  const bestFor = hotel.quickFacts.find((fact) => fact.label.toLowerCase() === "best for")?.value;
  const locationDetail = hotel.quickFacts.find((fact) => ["address", "location", "setting"].includes(fact.label.toLowerCase()))?.value;
  const hotelFaq = [
    { question: `Where is ${hotel.name}?`, answer: `${hotel.name} is in ${hotel.city}, ${hotel.country}.${locationDetail ? ` Its location is ${locationDetail.replace(/[.!]$/, "")}.` : ""}` },
    ...(hotel.rating !== undefined ? [{ question: `What is The Hotel Life's rating for ${hotel.name}?`, answer: `Our editors rate ${hotel.name} ${hotel.rating.toFixed(1)} out of 5 after assessing its sense of place, rooms, service, food, design and value.` }] : []),
    { question: `Who is ${hotel.name} best for?`, answer: bestFor ? `${hotel.name} is particularly well suited to ${bestFor.replace(/[.!]$/, "")}.` : `${hotel.name} suits travellers looking for a distinctive luxury stay in ${hotel.city}.` },
    { question: `How much does ${hotel.name} cost?`, answer: hotel.status === "restoration" ? "The hotel is closed for restoration. Booking links are paused; check the official hotel announcement for reopening information." : hotel.priceFrom !== undefined ? `Our ${hotel.year} review recorded an indicative starting rate of USD ${hotel.priceFrom.toLocaleString()} per night. Rates vary by date, room, taxes and availability; confirm a live quote before booking.` : "Check availability for your dates and room category. Request a total including taxes, meals and transfers before comparing offers." },
  ];

  return (
    <article className="pb-8">
      {hotel.status === "restoration" && <aside className="mt-8 border border-line bg-paper-2 p-6" aria-label="Hotel status">
        <h2 className="text-xl font-semibold">Closed for restoration</h2>
        <p className="mt-2">{hotel.statusNote}</p>
        <p className="mt-2">The archive below is retained for context. It should not be used to plan a current stay.</p>
        <a className="mt-3 inline-block underline" href="https://www.jumeirah.com/en/stay/dubai/jumeirah-burj-al-arab-a-jumeirah-icon">Read Jumeirah’s current update</a>
      </aside>}
      <JsonLd data={hotelReviewSchema(hotel)} />
      <JsonLd data={faqSchema(hotelFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Hotels", path: "/hotels" },
          { name: hotel.name, path: `/hotels/${hotel.slug}` },
        ])}
      />
      {/* ===== HERO ===== */}
      <SplitHero
        tone="plum"
        image={hotel.heroImage}
        alt={hotel.imageAlt ?? `${hotel.name} in ${hotel.city}, ${hotel.country}`}
        objectPosition={hotel.heroObjectPosition}
      >
        {hotel.rating !== undefined && (
          <p aria-label={`${hotel.rating} out of 5`} className="mb-auto hidden pb-10 font-display text-8xl font-light leading-none tracking-[-0.05em] lg:block">
            {hotel.rating.toFixed(1)}
            <span className="text-3xl tracking-normal text-paper/60"> / 5</span>
          </p>
        )}
        <p className="text-paper/75">
          {hotel.city}, {hotel.country}
          {hotel.rating !== undefined && <span className="lg:hidden"> · {hotel.rating.toFixed(1)} out of 5</span>}
        </p>
        <h1 className="font-display mt-2 text-5xl leading-[0.94] tracking-[-0.035em] sm:text-7xl">
          <Title>{hotel.name}</Title>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-snug text-paper/85 sm:text-xl">{hotel.tagline}.</p>
        {hotel.status !== "restoration" ? (
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <BookingLink
              href={booking.url}
              hotel={hotel.slug}
              network={booking.network}
              tracked={booking.tracked}
              placement="review-header"
              className="block w-full rounded-full bg-orange px-8 py-4 text-center font-semibold text-ink transition-colors hover:bg-apricot sm:w-auto"
            >
              {bookingLabel}
            </BookingLink>
            <p className="w-full text-center text-sm text-paper/75 sm:w-auto sm:text-left">
              {booking.tracked ? `${booking.network} partner link. We may earn a commission.` : `Opens ${booking.network === "the hotel" ? "the hotel\u2019s own site" : booking.network}.`}
            </p>
          </div>
        ) : <p className="mt-7 font-semibold">Closed for restoration</p>}
      </SplitHero>

      {/* ===== FACTS ===== */}
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-line py-8 lg:grid-cols-4 lg:gap-x-10 lg:py-10">
        {hotel.quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-ink-soft">{fact.label}</dt>
            <dd className="mt-1 text-lg font-semibold leading-snug text-ink lg:text-xl">{fact.value}</dd>
          </div>
        ))}
        {hotel.priceFrom !== undefined && hotel.status !== "restoration" && (
          <div>
            <dt className="text-sm text-ink-soft">Indicative from</dt>
            <dd className="mt-1 text-lg font-semibold leading-snug text-ink lg:text-xl">
              ${hotel.priceFrom.toLocaleString()} / night{hotel.priceNote ? ` · ${hotel.priceNote}` : ""}
            </dd>
          </div>
        )}
      </dl>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5 text-sm text-ink-soft">
        <span>
          {hotel.assessment ? "Assessed by " : "Reviewed by "}
          <Link href={authorPath(hotel.author!)} className="font-semibold text-ink hover:text-brass-deep hover:underline">{hotel.author}</Link>, {hotel.year}
        </span>
        <ShareWhatsApp url={`${SITE_URL}/hotels/${hotel.slug}`} title={`${hotel.name}, ${hotel.city}`} className="sm:ml-auto" />
      </div>

      {/* ===== BODY + SIDEBAR ===== */}
      <div className="mt-6 grid gap-12 lg:mt-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20 xl:gap-28">
        {/* Article */}
        <div className="min-w-0">
          <div className="flex max-w-[44rem] flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
            <Link href="/how-we-review" className="font-semibold text-brass-deep hover:underline">
              Read our review methodology
            </Link>
            {hotel.priceFrom !== undefined && <><span aria-hidden="true">·</span><span>Indicative rate recorded with the {hotel.year} review</span></>}
            {hotel.factChecked && (
              <>
                <span aria-hidden="true">·</span>
                <span>Hotel facts checked {hotel.factChecked}</span>
              </>
            )}
          </div>

          <div className="prose-editorial mt-8 [&>*:not(:has(figure))]:max-w-[44rem] [&>div>*:not(figure)]:max-w-[44rem]">
            {hotel.sections.map((section, i) => (
              <div key={i}>
                {section.heading && <h2 id={`section-${i}`}>{section.heading}</h2>}
                {section.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                {section.links && <ul>{section.links.map((link) => <li key={link.url}><Link href={link.url}>{link.label}</Link></li>)}</ul>}
                {section.image && (
                  <figure className="my-10 not-prose">
                    <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[3/2]">
                      <Image
                        src={section.image.src}
                        alt={section.image.alt ?? section.image.caption ?? hotel.name}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 940px, 100vw"
                      />
                    </div>
                    {section.image.caption && (
                      <figcaption className="mt-3 text-sm text-ink-muted">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            ))}

            {!hotel.assessment && <blockquote>{hotel.standout}</blockquote>}
            <p className="mt-8 text-sm text-ink-soft">Read our <Link href="/editorial-standards" className="underline">editorial standards and corrections policy</Link>.</p>
            <EditorialReferences relatedReading={hotel.relatedReading} sources={hotel.sources} />

            {hotel.factCheckSources && hotel.factCheckSources.length > 0 && (
              <aside className="not-prose mt-12 border-t border-line pt-6 text-sm leading-relaxed text-ink-muted">
                <p className="font-semibold text-ink">How this review was checked</p>
                <p className="mt-2">
                  {hotel.factCheckNote ?? "Changeable hotel details were checked against the primary sources below."}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {hotel.factCheckSources.map((source) => (
                    <li key={source.url}>
                      <a className="font-semibold text-brass-deep hover:underline" href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            {hotel.imageCredit && (
              <p className="not-prose mt-8 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                {hotel.imageCredit.prefix ?? hotel.imageCredit.kind ?? "Photograph"}:{" "}
                {hotel.imageCredit.url ? (
                  <a href={hotel.imageCredit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    {hotel.imageCredit.label}
                  </a>
                ) : hotel.imageCredit.label}
              </p>
            )}
          </div>

          {/* Phones only: follows the reader through the article, then comes to
              rest above the essentials. Plain CSS, no scroll listener. */}
          {hotel.status !== "restoration" && (
            <div className="sticky bottom-0 z-20 -mx-4 mt-8 flex items-center justify-between gap-4 border-t border-line bg-paper px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6 lg:hidden">
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-ink">{hotel.name}</span>
                <span className="block text-xs text-ink-muted">{booking.tracked ? `${booking.network} partner link` : booking.network === "the hotel" ? "Hotel\u2019s own site" : booking.network}</span>
              </span>
              <BookingLink
                href={booking.url}
                hotel={hotel.slug}
                network={booking.network}
                tracked={booking.tracked}
                placement="review-sticky"
                className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper"
              >
                {booking.destinationType === "search" ? "Search rates" : "Check availability"}
              </BookingLink>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-8 lg:order-first lg:self-start">
          <div>
            {hotel.sections.some((section) => section.heading) && (
              <nav aria-label="In this review" className="mb-8 hidden lg:block">
                <h2 className="font-semibold text-ink">In this review</h2>
                <ul className="mt-3 space-y-2.5">
                  {hotel.sections.map((section, i) => section.heading && (
                    <li key={section.heading}>
                      <a href={`#section-${i}`} className="block text-[0.95rem] leading-snug text-ink-soft hover:text-brass-deep">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {hotel.status !== "restoration" && <>
            <BookingLink
              href={booking.url}
              hotel={hotel.slug}
              network={booking.network}
              tracked={booking.tracked}
              placement="review-sidebar"
              className="block w-full rounded-full bg-ink py-3.5 text-center text-sm font-semibold text-paper transition-colors hover:bg-brass-deep"
            >
              {bookingLabel}
            </BookingLink>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">
              {booking.tracked ? (
                <>
                  {booking.network} partner link. We may earn a commission, at
                  no cost to you. It never affects our reviews.
                </>
              ) : booking.network === "the hotel" ? (
                <>Official hotel booking link. The Hotel Life does not earn a commission from this booking.</>
              ) : (
                <>{booking.network} link. The Hotel Life does not currently earn a commission from this booking.</>
              )}
            </p>
            {booking.destinationType === "search" && <p className="mt-2 text-xs leading-relaxed text-ink-soft">This opens a partner search. The reviewed property may not be listed or available; confirm the hotel name before booking.</p>}
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              {hotel.priceFrom !== undefined ? "Displayed prices are editorial indications, not live quotes. Your dates, room and taxes may change the final rate." : "Check the total for your dates, including taxes and any meal or transfer charges."}
            </p>
            </>}
            {hotel.status === "restoration" && <div className="mt-6 space-y-3">
              <p>Booking links are paused during restoration.</p>
              <Link className="block underline" href="/hotels/bulgari-resort-dubai">Consider Bulgari Resort Dubai</Link>
              <Link className="block underline" href="/guides/where-to-stay-in-dubai">Compare Dubai neighbourhoods</Link>
              <Link className="block underline" href="/newsletter">Get our hotel updates</Link>
            </div>}
          </div>

        </aside>
      </div>

      <section className="mx-auto mt-16 max-w-3xl border-t border-line pt-12">
        <h2 className="font-display text-4xl leading-none tracking-[-0.035em] text-ink sm:text-5xl"><span className="font-light">Planning a stay at </span><span className="font-semibold">{hotel.name}</span></h2>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {hotelFaq.map((item) => (
            <div key={item.question} className="py-6">
              <dt className="text-lg font-semibold text-ink">{item.question}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {shortlist && (
        <aside className="mx-auto mt-12 max-w-3xl border border-line bg-paper-2 p-6 sm:p-8">
          <h2 className="font-display text-3xl text-ink">
            Is {hotel.name} the right stay for your trip?
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Compare it with nine other addresses in Zinnia Thapar&apos;s{" "}
            <Link href={`/best-hotels/${shortlist.slug}`} className="font-semibold text-brass-deep hover:underline">
              10 best hotels in {shortlist.destination}
            </Link>{" "}
            shortlist, with the reason to choose each one and the drawback worth knowing first.
          </p>
        </aside>
      )}

      {/* ===== RELATED ===== */}
      <section className="mt-20">
        <div>
          <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-6xl"><span className="font-light">You may </span><span className="font-semibold">also like</span></h2>
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((h) => (
            <HotelCard key={h.slug} hotel={h} size="sm" />
          ))}
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link href="/hotels" className="text-sm font-semibold text-brass-deep hover:underline">
          ← Back to all hotels
        </Link>
      </div>
    </article>
  );
}
