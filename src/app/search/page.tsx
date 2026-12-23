import type { Metadata } from "next";
import Search, { type SearchItem } from "@/components/Search";
import { bestHotelsLists } from "@/content/best-hotels";

const rankings: SearchItem[] = bestHotelsLists.map((list) => ({
  type: "Ranking",
  title: list.title,
  sub: `${list.destination} · Ranked list`,
  href: `/best-hotels/${list.slug}`,
  haystack: `${list.title} ${list.destination}`.toLowerCase(),
}));

export const metadata: Metadata = {
  title: "Search",
  description: "Search The Hotel Life's reviews and guides by hotel, city, country or region.",
  robots: { index: false },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl py-12 sm:py-16">
      <header className="mb-8">
        <span className="eyebrow">Find your stay</span>
        <h1 className="font-display mt-2 text-4xl font-medium text-ink sm:text-5xl">Search</h1>
      </header>
      <Search initialQuery={q ?? ""} rankings={rankings} />
    </div>
  );
}
