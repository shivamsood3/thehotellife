import type { Metadata } from "next";
import { hotels, regions } from "@/content/hotels";
import HotelCard from "@/components/HotelCard";

export const metadata: Metadata = {
  alternates: { canonical: "/hotels" },
  title: "All Hotels · The World's Most Extraordinary Stays",
  description:
    "Every hotel we've reviewed, from grande dames to safari lodges. Honest, in-depth guides to the best places to stay around the world.",
};

const anchor = (region: string) => region.toLowerCase().replace(/[^a-z]+/g, "-");

export default function HotelsIndex() {
  return (
    <div className="pb-8">
      <header className="mt-10 max-w-2xl">
        <span className="eyebrow">The Collection</span>
        <h1 className="font-display mt-2 text-5xl font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl">
          Every Hotel, Reviewed
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          The complete index of stays worth crossing the world for, from a silent
          tower above Tokyo to a palazzo hung over the Amalfi Coast.
        </p>
      </header>

      <nav aria-label="Jump to a region" className="mt-8 flex flex-wrap gap-2">
        {regions.map((region) => (
          <a key={region} href={`#${anchor(region)}`} className="rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper">
            {region}
          </a>
        ))}
      </nav>

      {regions.map((region) => {
        const list = hotels.filter((hotel) => hotel.region === region);
        return (
          <section key={region} id={anchor(region)} className="mt-16 scroll-mt-8 lg:mt-24">
            <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-6xl">
              <span className="font-semibold">{region}</span> <span className="font-light">{list.length}</span>
            </h2>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((hotel) => (
                <HotelCard key={hotel.slug} hotel={hotel} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
