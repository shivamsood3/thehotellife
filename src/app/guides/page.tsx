import type { Metadata } from "next";
import { guides } from "@/content/guides";
import PageHeader from "@/components/PageHeader";
import PhotoTile from "@/components/PhotoTile";
import GuideCard from "@/components/GuideCard";

export const metadata: Metadata = {
  alternates: { canonical: "/guides" },
  title: "Travel Guides: Where to Go, When, and Where to Stay",
  description:
    "In-depth, honest travel guides from The Hotel Life, from 48 hours in Tokyo to choosing the right island in the Maldives.",
};

export default function GuidesIndex() {
  const [lead, ...rest] = [...guides].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

  return (
    <div className="pb-8">
      <PageHeader light="Travel" bold="guides">
        <p>
          The practical companion to our hotel reviews: how to go, when to go, and how to
          have the great destinations of the world on your own terms.
        </p>
      </PageHeader>

      <div className="bleed mt-12">
        <PhotoTile
          href={`/guides/${lead.slug}`}
          image={lead.heroImage}
          alt={lead.imageAlt ?? `Travel guide to ${lead.destination}`}
          title={lead.title}
          note={lead.dek}
          className="min-h-[28rem] px-4 lg:min-h-[40rem]"
          large
          sizes="100vw"
        />
      </div>

      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {rest.map((g) => (
          <GuideCard key={g.slug} guide={g} heading="h2" />
        ))}
      </div>
    </div>
  );
}
