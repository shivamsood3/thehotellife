import type { Metadata } from "next";
import Search from "@/components/Search";
import { searchData } from "@/lib/search-index";

export const metadata: Metadata = {
  title: "Search",
  description: "Search The Hotel Life's reviews, ranked city lists, guides and stories by hotel, city, country or reason to travel.",
  robots: { index: false },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? "";

  return (
    <div className="pt-10 pb-8 lg:pt-14">
      <h1 className="font-display mb-7 text-center text-4xl leading-none tracking-[-0.035em] text-ink sm:text-6xl">
        <span className="font-light">Where </span>
        <span className="font-semibold">to next?</span>
      </h1>
      <Search initialQuery={query} data={searchData} />
    </div>
  );
}
