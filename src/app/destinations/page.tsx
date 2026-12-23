import type { Metadata } from "next";
import { destinations } from "@/content/destinations";
import { hotels } from "@/content/hotels";
import HotelCard from "@/components/HotelCard";
import PageHeader from "@/components/PageHeader";
import PhotoTile from "@/components/PhotoTile";
import SectionHeading from "@/components/SectionHeading";
import { cityEntries } from "@/lib/cities";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Destinations: The World's Great Hotels, by Region",
  description:
    "Explore independent reviews of extraordinary hotels across Europe, Asia, the Americas, the Middle East and Africa, plus eight editor-selected stays to begin with.",
};

const FEATURED_SLUGS = [
  "the-johri-jaipur",
  "passalacqua",
  "park-hyatt-kyoto",
  "aman-new-york",
  "the-brando",
  "rosewood-sao-paulo",
  "six-senses-fort-barwara",
  "rambagh-palace-jaipur",
];

export default function DestinationsIndex() {
  const featuredHotels = FEATURED_SLUGS.flatMap((slug) => {
    const hotel = hotels.find((item) => item.slug === slug);
    return hotel ? [hotel] : [];
  });

  return (
    <div className="pb-8">
      <PageHeader bold="Destinations">
        <p>
          Four corners of the world, each with its own idea of what a great hotel should be.
          Start with a region and let it lead you somewhere unexpected.
        </p>
      </PageHeader>

      <div className="bleed mt-12 grid gap-px sm:grid-cols-2">
        {destinations.map((d) => {
          const count = hotels.filter((h) => h.region === d.region).length;
          return (
            <PhotoTile
              key={d.slug}
              href={`/destinations/${d.slug}`}
              image={d.heroImage}
              alt={`Hotels across ${d.name}`}
              title={d.name}
              note={`${d.dek} ${count} hotels.`}
              className="aspect-[4/3] lg:aspect-[16/11]"
              large
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          );
        })}
      </div>

      <section className="mt-20 lg:mt-28">
        <SectionHeading light="Or start with" bold="a city" href="/best-hotels" link="All rankings" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {cityEntries.map((city) => (
            <PhotoTile key={city.slug} href={`/best-hotels/${city.slug}`} image={city.image} alt={city.alt} title={city.city} titlePrefix="10 best hotels in" heading="h3" className="aspect-square" />
          ))}
        </div>
      </section>

      <section className="mt-20 lg:mt-28">
        <SectionHeading light="Hotels worth" bold="travelling for" href="/hotels" link="All hotel reviews" />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Eight places to begin: an eight-suite haveli inside Jaipur&apos;s
          jewellers&apos; market, a private South Pacific atoll, a maximal Lake Como
          villa and five more hotels that make their destination newly legible.
        </p>
        <div className="mt-9 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.slug} hotel={hotel} size="sm" />
          ))}
        </div>
      </section>

    </div>
  );
}
