import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { destinations, getDestination } from "@/content/destinations";
import { hotels } from "@/content/hotels";
import { getGuidesByRegion } from "@/content/guides";
import PhotoHero from "@/components/PhotoHero";
import SectionHeading from "@/components/SectionHeading";
import Title from "@/components/Title";
import HotelCard from "@/components/HotelCard";
import GuideCard from "@/components/GuideCard";

export function generateStaticParams() {
  return destinations.map((d) => ({ region: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ region: string }>;
}): Promise<Metadata> {
  const { region } = await params;
  const dest = getDestination(region);
  if (!dest) return { title: "Not found" };
  return {
    title: `Best Luxury Hotels in ${dest.name} (2026)`,
    alternates: { canonical: `/destinations/${dest.slug}` },
    description: dest.dek,
    openGraph: { title: `${dest.name} · The Hotel Life`, description: dest.dek, images: [dest.heroImage] },
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const dest = getDestination(region);
  if (!dest) notFound();

  const regionHotels = hotels.filter((h) => h.region === dest.region);
  const regionGuides = getGuidesByRegion(dest.region);

  return (
    <div className="pb-8">
      {/* Hero */}
      <PhotoHero image={dest.heroImage} alt={`Hotels and places to stay across ${dest.name}`}>
        <h1 className="font-display text-6xl leading-[0.94] tracking-[-0.035em] sm:text-8xl">
          <Title>{dest.name}</Title>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-snug text-balance sm:text-xl">{dest.dek}</p>
      </PhotoHero>

      {/* Intro */}
      <div className="mx-auto mt-10 max-w-2xl">
        <div className="prose-editorial mt-6">
          {dest.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>


      {/* Hotels in region */}
      <section className="mt-16">
        <SectionHeading light="Hotels in" bold={dest.name} href="/hotels" link="All reviews" />
        <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {regionHotels.map((h) => (
            <HotelCard key={h.slug} hotel={h} />
          ))}
        </div>
      </section>

      {/* Guides in region */}
      {regionGuides.length > 0 && (
        <section className="mt-20">
          <SectionHeading light={dest.name} bold="guides" href="/guides" link="All guides" />
          <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {regionGuides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
