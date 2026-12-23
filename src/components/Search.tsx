"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import HotelCard from "@/components/HotelCard";
import PhotoTile from "@/components/PhotoTile";
import StoryCard from "@/components/StoryCard";
import { search, suggest, type SearchData } from "@/lib/search";

const TABS = [
  { id: "all", label: "Everything" },
  { id: "hotels", label: "Hotels" },
  { id: "lists", label: "City lists" },
  { id: "stories", label: "Guides and stories" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const IDEAS = ["Honeymoon", "Pool", "Safari", "Beach", "Palace", "Design"];

export default function Search({ initialQuery = "", data }: { initialQuery?: string; data: SearchData }) {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<Tab>("all");
  const [topRated, setTopRated] = useState(false);
  const deferred = useDeferredValue(query);

  const q = deferred.trim();
  const active = q.length >= 2;
  const results = useMemo(() => (active ? search(data, q) : null), [active, data, q]);

  // Keep the address in step so Back returns to the same results.
  const update = (value: string) => {
    setQuery(value);
    setTab("all");
    const trimmed = value.trim();
    window.history.replaceState(null, "", trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  const counts = results && {
    hotels: results.hotels.length + results.listed.length,
    lists: results.cities.length,
    stories: results.stories.length,
  };
  const total = counts ? counts.hotels + counts.lists + counts.stories : 0;
  const correction = active && total === 0 ? suggest(data, q) : undefined;
  const hotels = results
    ? topRated
      ? [...results.hotels].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      : results.hotels
    : [];
  const show = (id: Exclude<Tab, "all">) => tab === "all" || tab === id;

  return (
    <div>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="relative mx-auto max-w-3xl">
        <svg className="pointer-events-none absolute top-1/2 left-6 -translate-y-1/2 text-ink" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
          <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <input
          autoFocus={!initialQuery}
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(event) => update(event.target.value)}
          placeholder="City, hotel or occasion"
          aria-label="Search hotels, cities, guides and stories"
          className="w-full rounded-full border border-line bg-white py-5 pr-16 pl-16 text-lg text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none sm:text-xl"
        />
        {query && (
          <button type="button" onClick={() => update("")} aria-label="Clear search" className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink hover:bg-paper-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m2 2 12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </form>

      <p role="status" className="sr-only">
        {active ? `${total} ${total === 1 ? "result" : "results"} for ${q}` : ""}
      </p>

      {counts && total > 0 && (
        <div className="-mx-4 mt-6 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex w-max gap-2" role="group" aria-label="Filter results">
            {TABS.map(({ id, label }) => {
              const count = id === "all" ? total : counts[id];
              if (!count) return null;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tab === id}
                  onClick={() => setTab(id)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    tab === id ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
                  }`}
                >
                  {label} <span className="font-normal opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {results && total > 0 && (
        <div className="mt-10 space-y-16 lg:mt-14 lg:space-y-24">
          {show("lists") && results.cities.length > 0 && (
            <section aria-label="City lists">
              {results.cities.length === 1 ? (
                <PhotoTile
                  href={`/best-hotels/${results.cities[0].slug}`}
                  image={results.cities[0].image}
                  alt={results.cities[0].alt}
                  title={results.cities[0].title}
                  note="Our ranked list, with the drawback worth knowing for each"
                  className="aspect-[4/3] sm:aspect-[3/1]"
                  large
                  sizes="100vw"
                />
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                  {results.cities.map((city) => (
                    <PhotoTile
                      key={city.slug}
                      href={`/best-hotels/${city.slug}`}
                      image={city.image}
                      alt={city.alt}
                      title={city.theme ? "Weddings in India" : city.city}
                      note="Ten best hotels"
                      className="aspect-square"
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {show("hotels") && counts!.hotels > 0 && (
            <section>
              {hotels.length > 0 && (
                <>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <h2 className="font-display text-3xl leading-none text-ink sm:text-5xl">
                      <span className="font-light">Hotels, </span>
                      <span className="font-semibold">reviewed</span>
                    </h2>
                    {hotels.length > 2 && hotels.some((hotel) => hotel.rating !== undefined) && (
                      <button type="button" aria-pressed={topRated} onClick={() => setTopRated((value) => !value)} className="font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-brass-deep">
                        {topRated ? "Show best match first" : "Show top rated first"}
                      </button>
                    )}
                  </div>
                  <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {hotels.map((hotel) => (
                      <HotelCard key={hotel.slug} hotel={hotel} />
                    ))}
                  </div>
                </>
              )}
              {results.listed.length > 0 && (
                <div className={hotels.length > 0 ? "mt-16" : ""}>
                  <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {hotels.length > 0 ? "Also on our shortlists" : "On our shortlists"}
                  </h2>
                  <ul className="mt-5 grid gap-x-12 border-t border-line lg:grid-cols-2">
                    {results.listed.map((hotel) => (
                      <li key={hotel.href} className="border-b border-line">
                        <Link href={hotel.href} className="group flex items-baseline justify-between gap-6 py-4">
                          <span>
                            <span className="block text-lg font-semibold text-ink group-hover:text-brass-deep">{hotel.name}</span>
                            <span className="mt-0.5 block text-sm text-ink-soft">{hotel.bestFor}</span>
                          </span>
                          <span className="shrink-0 text-right text-sm text-ink-soft">
                            {hotel.rank ? `No. ${hotel.rank} in ${hotel.place}` : hotel.place}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {show("stories") && results.stories.length > 0 && (
            <section>
              <h2 className="font-display text-3xl leading-none text-ink sm:text-5xl">
                <span className="font-light">Guides and </span>
                <span className="font-semibold">stories</span>
              </h2>
              <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {results.stories.map((story) => (
                  <StoryCard key={story.href} story={story} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {active && total === 0 && (
        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-xl text-ink">We haven&apos;t covered &ldquo;{q}&rdquo; yet.</p>
          {correction && (
            <p className="mt-3 text-lg text-ink-soft">
              Did you mean{" "}
              <button type="button" onClick={() => update(correction)} className="font-semibold text-ink underline underline-offset-4 hover:text-brass-deep">
                {correction}
              </button>
              ?
            </p>
          )}
        </div>
      )}

      {(!active || total === 0) && (
        <>
          <div className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
            {IDEAS.map((idea) => (
              <button key={idea} type="button" onClick={() => update(idea)} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink">
                {idea}
              </button>
            ))}
          </div>
          <section className="mt-14 lg:mt-20">
            <h2 className="sr-only">Ten best, city by city</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {data.cities.filter((city) => !city.theme).map((city) => (
                <PhotoTile key={city.slug} href={`/best-hotels/${city.slug}`} image={city.image} alt={city.alt} title={city.city} titlePrefix="10 best hotels in" heading="h3" className="aspect-square" />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
