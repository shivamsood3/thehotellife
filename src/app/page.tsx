import Image from "next/image";
import Link from "next/link";
import HeroBackgroundVideo from "@/components/HeroBackgroundVideo";
import { hotels, getFeatured, regions, type Region } from "@/content/hotels";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { bestHotelsLists } from "@/content/best-hotels";
import { articles } from "@/content/articles";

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

export default function Home() {
  const [leadHotel, ...moreHotels] = hotels.slice(1, 6);
  const editorPick = getFeatured()[3] ?? hotels[6];
  const [leadStory, ...moreStories] = articles.slice(0, 4);

  return (
    <div className="pb-8">
      <JsonLd data={faqSchema(HOME_FAQ)} />

      {/* ============ OPENING ============ */}
      {/* Type sits on the page, not on the film, so neither needs a scrim. */}
      <section className="pt-8 sm:pt-12 lg:pt-16">
        <div className="grid gap-6 lg:grid-cols-[2.3fr_1fr] lg:items-end lg:gap-12">
          <p className="font-display text-[2.75rem] leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl xl:text-[5.25rem]">
            <span className="block">The places we go.</span>
            <span className="block">The hotels <em>we remember.</em></span>
          </p>
          <div className="lg:pb-2">
            <h1 className="text-base leading-relaxed text-ink-soft sm:text-lg">
              The Hotel Life is an independent guide to extraordinary hotels:
              detailed reviews, useful drawbacks and the stays worth crossing a
              continent for.
            </h1>
            <Link
              href="/hotels"
              className="mt-5 inline-block border-b border-ink pb-1 text-sm font-semibold text-ink transition-colors hover:border-brass-deep hover:text-brass-deep"
            >
              Explore the hotels
            </Link>
          </div>
        </div>
        <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-sm bg-paper-2 sm:mt-12 sm:aspect-[16/8]">
          <HeroBackgroundVideo />
        </div>
      </section>

      {/* ============ THE EDIT ============ */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading title="Latest from The Edit" href="/the-edit" link="All stories" />
        <div className="mt-8 grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <Link href={`/the-edit/${leadStory.slug}`} className="card-zoom group block">
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-paper-2">
              <Image
                src={leadStory.cardImage}
                alt={leadStory.imageAlt ?? leadStory.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
            <h3 className="font-display mt-5 text-3xl leading-[1.08] text-ink group-hover:text-brass-deep sm:text-[2.75rem]">
              {leadStory.title}
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{leadStory.excerpt}</p>
            <p className="mt-3 text-sm text-ink-muted">
              {leadStory.author} · {leadStory.date}
            </p>
          </Link>
          <ul className="divide-y divide-line border-y border-line lg:border-t-0">
            {moreStories.map((story) => (
              <li key={story.slug}>
                <Link
                  href={`/the-edit/${story.slug}`}
                  className="card-zoom group grid grid-cols-[1fr_6.5rem] gap-5 py-6 sm:grid-cols-[1fr_8.5rem] lg:py-7"
                >
                  <div>
                    <h3 className="font-display text-[1.45rem] leading-[1.15] text-ink group-hover:text-brass-deep">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      {story.author} · {story.date}
                    </p>
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-sm bg-paper-2">
                    <Image src={story.cardImage} alt="" fill className="object-cover" sizes="136px" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading title="Hotels, reviewed" href="/hotels" link={`All ${hotels.length} reviews`} />
        <Link
          href={`/hotels/${leadHotel.slug}`}
          className="card-zoom group mt-8 grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:items-end lg:gap-12"
        >
          <div className="order-2 lg:order-1 lg:pb-2">
            <p className="text-sm text-ink-soft">
              {leadHotel.city}, {leadHotel.country}
            </p>
            <h3 className="font-display mt-2 text-4xl leading-[1.02] text-ink group-hover:text-brass-deep sm:text-5xl">
              {leadHotel.name}
            </h3>
            <p className="mt-4 leading-relaxed text-ink-soft">{leadHotel.excerpt}</p>
          </div>
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-sm bg-paper-2 lg:order-2 lg:aspect-[16/9]">
            <Image
              src={leadHotel.heroImage}
              alt={leadHotel.imageAlt ?? `${leadHotel.name} in ${leadHotel.city}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 65vw"
            />
          </div>
        </Link>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          {moreHotels.map((hotel) => (
            <Link key={hotel.slug} href={`/hotels/${hotel.slug}`} className="card-zoom group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper-2">
                <Image
                  src={hotel.cardImage}
                  alt={hotel.imageAlt ?? `${hotel.name} in ${hotel.city}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="mt-4 text-sm text-ink-soft">{hotel.city}</p>
              <h3 className="font-display mt-1 text-xl leading-[1.12] text-ink group-hover:text-brass-deep sm:text-2xl">
                {hotel.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ EDITOR'S PICK ============ */}
      <section className="mt-20 overflow-hidden rounded-sm bg-ink text-paper lg:mt-28">
        <Link href={`/hotels/${editorPick.slug}`} className="card-zoom group grid lg:grid-cols-[1.35fr_1fr]">
          <div className="relative min-h-[320px] overflow-hidden lg:min-h-[600px]">
            <Image
              src={editorPick.heroImage}
              alt={editorPick.imageAlt ?? `${editorPick.name}, ${editorPick.city}, ${editorPick.country}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="flex flex-col justify-between gap-12 p-7 sm:p-12">
            <p className="text-sm text-paper/75">Editor&apos;s pick</p>
            <div>
              <p className="font-display text-[1.75rem] italic leading-[1.2] sm:text-4xl">
                &ldquo;{editorPick.standout}&rdquo;
              </p>
              <h2 className="mt-8 text-lg font-semibold">{editorPick.name}</h2>
              <p className="mt-1 text-sm text-paper/75">
                {editorPick.city}, {editorPick.country}
              </p>
              <span className="mt-6 inline-block border-b border-paper/50 pb-1 text-sm font-semibold group-hover:border-paper">
                {editorPick.assessment ? "Read the assessment" : "Read the review"}
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ============ RANKED CITY LISTS ============ */}
      {/* The strongest commercial pages on the site. Linking them from here
          shortens the crawl path and passes them homepage authority. */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading title="Best hotels, city by city" href="/best-hotels" link="All rankings" />
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {bestHotelsLists.filter((list) => !list.theme).map((list) => (
            <Link key={list.slug} href={`/best-hotels/${list.slug}`} className="card-zoom group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-paper-2">
                <Image
                  src={CITY_RANKING_IMAGES[list.slug] ?? list.heroImage}
                  alt={list.heroAlt ?? `${list.destination}, ${list.country}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <h3 className="font-display mt-3 text-xl leading-tight text-ink group-hover:text-brass-deep sm:text-2xl">
                <span className="sr-only">10 best hotels in </span>
                {list.destination}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{list.hotels.length} ranked hotels</p>
            </Link>
          ))}
        </div>
        <Link
          href="/best-hotels/destination-wedding-hotels-india"
          className="group mt-12 grid gap-2 border-y border-line py-7 sm:grid-cols-[1fr_1.3fr] sm:gap-12"
        >
          <h3 className="font-display text-2xl leading-tight text-ink group-hover:text-brass-deep sm:text-3xl">
            Destination wedding hotels in India
          </h3>
          <p className="leading-relaxed text-ink-soft">
            From a palace above Jodhpur to Kerala&apos;s quieter coast: the setting
            weighed against the guest rooms, transfers and weather plan that make a
            celebration work.
          </p>
        </Link>
      </section>

      {/* ============ DESTINATIONS ============ */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading title="Explore by region" href="/destinations" link="All destinations" />
        <ul className="mt-2 divide-y divide-line border-b border-line">
          {regions.map((region) => (
            <li key={region}>
              <Link
                href={REGION_PATHS[region]}
                className="group flex items-baseline justify-between gap-6 py-5 sm:py-7"
              >
                <span className="font-display text-3xl leading-none text-ink transition-colors group-hover:text-brass-deep sm:text-5xl">
                  {region}
                </span>
                <span className="shrink-0 text-sm text-ink-muted">
                  {hotels.filter((hotel) => hotel.region === region).length} hotels
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ EDITORIAL FAQ ============ */}
      <section className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="font-display text-3xl leading-[1.08] text-ink sm:text-[2.75rem]">
          About The Hotel Life
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQ.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-lg font-medium text-ink hover:text-brass-deep [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-ink pb-4">
      <h2 className="font-display text-3xl leading-[1.08] text-ink sm:text-[2.75rem]">{title}</h2>
      <Link href={href} className="shrink-0 text-sm font-semibold text-brass-deep hover:underline">
        {link}
      </Link>
    </div>
  );
}
