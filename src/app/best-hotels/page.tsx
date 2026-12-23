import type { Metadata } from "next";
import Link from "next/link";
import { bestHotelsLists } from "@/content/best-hotels";
import PageHeader from "@/components/PageHeader";
import PhotoTile from "@/components/PhotoTile";
import { cityEntries } from "@/lib/cities";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Best Hotels: THL's Independent Destination Shortlists",
  description:
    "Independent, carefully edited lists of the best hotels in the world's great destinations, with candid advice on who each hotel suits—and who it does not.",
  alternates: { canonical: "/best-hotels" },
  openGraph: {
    title: "The Best Hotels, Chosen by The Hotel Life",
    description:
      "Ranked destination shortlists with clear reasons, useful caveats and no paid placements.",
    url: "/best-hotels",
  },
};

export default function BestHotelsIndex() {
  return (
    <div className="pb-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Best Hotels", path: "/best-hotels" },
        ])}
      />

      <PageHeader light="The best hotels," bold="with reasons">
        <p>
          Not an inventory of every five-star address. These are tightly edited,
          regularly checked lists that explain which hotel is right for which
          trip, and the compromises worth knowing before you book.
        </p>
      </PageHeader>

      <section className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {cityEntries.map((city) => (
          <PhotoTile key={city.slug} href={`/best-hotels/${city.slug}`} image={city.image} alt={city.alt} title={city.city} titlePrefix="10 best hotels in" note={city.country === city.city ? undefined : city.country} sizes="(max-width: 1024px) 50vw, 33vw" />
        ))}
        {bestHotelsLists.filter((list) => list.theme).map((list) => (
          <PhotoTile key={list.slug} href={`/best-hotels/${list.slug}`} image={list.heroImage} alt={list.heroAlt ?? list.title} title={list.cardTitle ?? list.title} className="col-span-2 aspect-[4/3] sm:aspect-[5/2] lg:col-span-3" large sizes="100vw" />
        ))}
      </section>

      <section className="mx-auto mt-20 max-w-3xl text-center lg:mt-28">
        <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-5xl">
          <span className="font-light">Never </span><span className="font-semibold">a paid placement</span>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Hotels cannot buy a position on these lists. Selection considers sense
          of place, rooms, service, food, design, location and value within the
          hotel&apos;s own category. Each entry includes a caveat because the best
          hotel in a destination is not automatically the best hotel for every
          traveller.
        </p>
        <Link href="/how-we-review" className="mt-6 inline-block font-semibold text-ink underline underline-offset-4 hover:text-brass-deep">
          Read how we review
        </Link>
      </section>
    </div>
  );
}
