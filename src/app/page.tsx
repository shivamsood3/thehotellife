import Image from "next/image";
import Link from "next/link";
import HeroBackgroundVideo from "@/components/HeroBackgroundVideo";
import { hotels, getFeatured, regions, type Region } from "@/content/hotels";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { bestHotelsLists } from "@/content/best-hotels";
import { articles } from "@/content/articles";
import { collections } from "@/content/collections";
import CityIndex from "@/components/CityIndex";
import Title from "@/components/Title";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "The Hotel Life | Independent Luxury Hotel Reviews" },
  description:
    "Independent luxury hotel reviews, destination guides and ranked hotel collections. Find the world's best hotels—and the stays genuinely worth the journey.",
  alternates: { canonical: "/" },
};

const HOME_FAQ = [
  {
    question: "What is The Hotel Life?",
    answer:
      "The Hotel Life is an independent editorial guide to exceptional hotels, with detailed reviews, destination advice and curated best-hotel lists.",
  },
  {
    question: "How does The Hotel Life choose hotels?",
    answer:
      "We prioritise a clear sense of place, design, service, food, comfort and value within the hotel's category. We publish drawbacks as well as strengths and do not sell rankings.",
  },
  {
    question: "Does The Hotel Life earn money from booking links?",
    answer:
      "Some booking links are affiliate links, which may earn The Hotel Life a commission at no extra cost to the reader. Commercial relationships never change our editorial verdicts and are disclosed on the page.",
  },
  {
    question: "How often are hotel reviews updated?",
    answer:
      "Reviews and guides carry an editorial date and are revisited when hotels renovate, change operators or materially alter their rooms, restaurants or facilities.",
  },
];

const REGION_PATHS: Record<Region, string> = {
  Europe: "/destinations/europe",
  Asia: "/destinations/asia",
  "The Americas": "/destinations/americas",
  "Middle East & Africa": "/destinations/mea",
};

const CITY_RANKING_IMAGES: Record<string, string> = {
  "new-york": "/cities/new-york.jpg",
  paris: "/cities/paris.jpg",
  london: "/cities/london.jpg",
  "hong-kong": "/cities/hong-kong.jpg",
  singapore: "/cities/singapore.jpg",
  bangkok: "/cities/bangkok.jpg",
  udaipur: "/cities/udaipur.jpg",
  jodhpur: "/cities/jodhpur.jpg",
  jaipur: "/cities/jaipur.jpg",
  goa: "/cities/goa.jpg",
  "new-delhi": "/cities/new-delhi.jpg",
  mumbai: "/cities/mumbai.jpg",
};

const bySlug = (slug: string) => hotels.find((hotel) => hotel.slug === slug);

/** Suggestions for the finder: every city we review, once. */
const CITIES = [...new Set(hotels.map((hotel) => hotel.city))].sort();

export default function Home() {
  const editorPick = getFeatured()[3] ?? hotels[6];
  // The lead panel is built around the score, so it needs a rated review.
  const leadHotel =
    getFeatured().find((hotel) => hotel.rating !== undefined && hotel.slug !== editorPick.slug) ?? hotels[0];
  const moreHotels = hotels
    .slice(1)
    .filter((hotel) => hotel.slug !== leadHotel.slug && hotel.slug !== editorPick.slug)
    .slice(0, 4);
  const [leadStory, ...moreStories] = articles.slice(0, 4);
  const cities = bestHotelsLists
    .filter((list) => !list.theme)
    .map((list) => ({
      slug: list.slug,
      city: list.destination,
      country: list.country,
      image: CITY_RANKING_IMAGES[list.slug] ?? list.heroImage,
      alt: list.heroAlt ?? `${list.destination}, ${list.country}`,
    }));

  return (
    <div>
      <JsonLd data={faqSchema(HOME_FAQ)} />

      {/* ============ OPENING ============ */}
      {/* Words sit directly on the film. The shade is neutral black, never a
          brand colour, and only strong enough to keep white text readable
          when the film cuts to bright sky. */}
      <section className="bleed relative flex h-[calc(100svh-4.5rem)] max-h-[54rem] min-h-[34rem] items-center justify-center overflow-hidden bg-black lg:min-h-[38rem]">
        <HeroBackgroundVideo />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/30 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.4),transparent_72%)]"
        />
        <div className="relative w-full max-w-6xl px-5 py-12 text-center text-white">
          <p className="font-display text-[2.6rem] leading-[0.98] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <span className="block font-light">The places we go.</span>
            <span className="block font-semibold">The hotels we remember.</span>
          </p>
          <h1 className="mx-auto mt-6 max-w-xl leading-relaxed text-white sm:text-lg">
            The Hotel Life is an independent guide to extraordinary hotels:
            detailed reviews, useful drawbacks and the stays worth crossing a
            continent for.
          </h1>
          <form action="/search" role="search" className="mx-auto mt-8 flex max-w-xl rounded-full bg-white p-1.5 text-left">
            <input
              type="search"
              name="q"
              required
              list="hotel-cities"
              aria-label="Search by hotel, city or country"
              placeholder="City or hotel"
              className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-cyan-deep"
            />
            <datalist id="hotel-cities">
              {CITIES.map((city) => (
                <option key={city} value={city} />
              ))}
            </datalist>
            <button
              type="submit"
              className="shrink-0 rounded-full bg-orange px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-apricot sm:px-7"
            >
              Find a hotel
            </button>
          </form>
        </div>
      </section>

      {/* ============ COLLECTIONS, AS DOOR HANGERS ============ */}
      <section className="mt-20 lg:mt-28">
        <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-6xl">
          <span className="font-light">What are you </span>
          <span className="font-semibold">travelling for?</span>
        </h2>
        {/* The rail runs behind the hangers at the height of the hook. */}
        <div className="bleed relative mt-8 overflow-x-auto [scrollbar-width:none] lg:mt-12 [&::-webkit-scrollbar]:hidden">
          <ul className="bleed-pad relative flex w-max min-w-full snap-x scroll-px-4 justify-between gap-5 pt-3 pb-4 lg:gap-8">
            <li aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-9 h-[3px] bg-ink lg:top-12" />
            {collections.map((collection) => {
              const hotel = bySlug(collection.cover ?? collection.slugs[0]);
              if (!hotel) return null;
              return (
                <li key={collection.id} className="w-[11.5rem] shrink-0 snap-start sm:w-56 lg:w-auto lg:flex-1">
                  <Link href={`/the-edit#${collection.id}`} className="group block">
                    <div className="hanger-swing">
                      <div className="hanger relative bg-paper-2">
                        <Image
                          src={hotel.cardImage}
                          alt={hotel.imageAlt ?? `${hotel.name} in ${hotel.city}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 224px, 20vw"
                        />
                      </div>
                    </div>
                    <h3 className="font-display mt-5 text-xl font-semibold leading-tight text-ink group-hover:text-brass-deep lg:text-2xl">
                      {collection.label}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{hotel.name} and {collection.slugs.length - 1} more</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="mt-20 lg:mt-32">
        <SectionHeading light="Hotels," bold="reviewed" href="/hotels" link={`All ${hotels.length} reviews`} />
        <Link href={`/hotels/${leadHotel.slug}`} className="card-zoom group mt-8 grid lg:mt-10 lg:grid-cols-[1.9fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden bg-paper-2 lg:aspect-[16/10]">
            <Image
              src={leadHotel.heroImage}
              alt={leadHotel.imageAlt ?? `${leadHotel.name} in ${leadHotel.city}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 65vw"
            />
          </div>
          <div className="flex flex-col justify-between gap-8 bg-paper-2 p-6 sm:p-9">
            {leadHotel.rating !== undefined ? (
              <p aria-label={`${leadHotel.rating} out of 5`} className="font-display text-6xl font-light leading-none tracking-[-0.05em] text-ink lg:text-8xl">
                {leadHotel.rating.toFixed(1)}
              </p>
            ) : <span />}
            <div>
              <p className="text-ink-soft">
                {leadHotel.city}, {leadHotel.country}
              </p>
              <h3 className="font-display mt-1 text-4xl leading-[0.98] tracking-[-0.03em] text-ink group-hover:text-brass-deep lg:text-5xl">
                <Title>{leadHotel.name}</Title>
              </h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{leadHotel.excerpt}</p>
            </div>
          </div>
        </Link>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {moreHotels.map((hotel) => (
            <Link key={hotel.slug} href={`/hotels/${hotel.slug}`} className="card-zoom group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                <Image
                  src={hotel.cardImage}
                  alt={hotel.imageAlt ?? `${hotel.name} in ${hotel.city}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="font-display mt-4 text-lg leading-[1.1] text-ink group-hover:text-brass-deep sm:text-2xl">
                <Title>{hotel.name}</Title>
              </h3>
              <p className="mt-1.5 text-sm text-ink-soft">{hotel.city}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ THE EDIT ============ */}
      <section className="bleed bleed-pad mt-20 bg-apricot py-16 lg:mt-32 lg:py-24">
        <SectionHeading light="The" bold="Edit" href="/the-edit" link="All stories" />
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <Link href={`/the-edit/${leadStory.slug}`} className="card-zoom group block">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={leadStory.cardImage}
                alt={leadStory.imageAlt ?? leadStory.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <h3 className="font-display mt-6 text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-ink group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 sm:text-5xl">
              {leadStory.title}
            </h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink sm:text-lg">{leadStory.excerpt}</p>
          </Link>
          <ul className="flex flex-col justify-between gap-8">
            {moreStories.map((story) => (
              <li key={story.slug}>
                <Link href={`/the-edit/${story.slug}`} className="card-zoom group grid grid-cols-[7rem_1fr] items-center gap-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={story.cardImage} alt="" fill className="object-cover" sizes="160px" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-[1.1] text-ink group-hover:underline group-hover:underline-offset-4 sm:text-2xl">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">{story.date}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ RANKED CITY LISTS ============ */}
      {/* The strongest commercial pages on the site. Linking them from here
          shortens the crawl path and passes them homepage authority. */}
      <section className="mt-20 lg:mt-32">
        <SectionHeading light="Ten best," bold="city by city" href="/best-hotels" link="All rankings" />
        <CityIndex cities={cities} />
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Planning a celebration? See our{" "}
          <Link href="/best-hotels/destination-wedding-hotels-india" className="font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-brass-deep">
            best destination wedding hotels in India
          </Link>
          , from a palace above Jodhpur to Kerala&apos;s quieter coast.
        </p>
      </section>

      {/* ============ EDITOR'S PICK ============ */}
      <section className="bleed mt-20 bg-sky lg:mt-32">
        <Link href={`/hotels/${editorPick.slug}`} className="card-zoom group grid lg:min-h-[42rem] lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-auto">
            <Image
              src={editorPick.heroImage}
              alt={editorPick.imageAlt ?? `${editorPick.name}, ${editorPick.city}, ${editorPick.country}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-between gap-12 px-4 py-10 text-ink sm:px-6 lg:py-16 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
            <p className="font-medium">Editor&apos;s pick</p>
            <div>
              <p className="font-display text-3xl font-light leading-[1.08] tracking-[-0.035em] sm:text-5xl">
                {editorPick.standout}
              </p>
              <h2 className="mt-8 text-xl font-semibold">{editorPick.name}</h2>
              <p className="mt-1 text-ink-soft">
                {editorPick.city}, {editorPick.country}
              </p>
              <span className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors group-hover:bg-brass-deep">
                {editorPick.assessment ? "Read the assessment" : "Read the review"}
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ============ REGIONS + FAQ ============ */}
      <section className="mt-20 grid gap-16 lg:mt-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-3xl leading-none tracking-[-0.035em] text-ink sm:text-5xl">
            <span className="font-light">Start with </span>
            <span className="font-semibold">a region</span>
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {regions.map((region) => (
              <li key={region}>
                <Link href={REGION_PATHS[region]} className="flex items-baseline justify-between gap-6 py-5 text-ink hover:text-brass-deep">
                  <span className="text-xl font-medium">{region}</span>
                  <span className="shrink-0 text-sm text-ink-soft">
                    {hotels.filter((hotel) => hotel.region === region).length} hotels
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl leading-none tracking-[-0.035em] text-ink sm:text-5xl">
            <span className="font-light">Good </span>
            <span className="font-semibold">to know</span>
          </h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {HOME_FAQ.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-xl font-medium leading-snug text-ink hover:text-brass-deep [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ light, bold, href, link }: { light: string; bold: string; href: string; link: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-6xl">
        <span className="font-light">{light} </span>
        <span className="font-semibold">{bold}</span>
      </h2>
      <Link href={href} className="font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-brass-deep">
        {link}
      </Link>
    </div>
  );
}
