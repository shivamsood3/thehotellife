import type { Metadata } from "next";
import { hotels } from "@/content/hotels";
import { articles } from "@/content/articles";
import { collections } from "@/content/collections";
import HotelCard from "@/components/HotelCard";
import PageHeader from "@/components/PageHeader";
import PhotoTile from "@/components/PhotoTile";
import StoryCard from "@/components/StoryCard";

export const metadata: Metadata = {
  alternates: { canonical: "/the-edit" },
  title: "The Edit · Our Most Opinionated Hotel Lists",
  description:
    "Curated collections from The Hotel Life: the best hotel pools, the great grande dames, where to honeymoon, and stays for the design-obsessed.",
};

export default function TheEdit() {
  const [lead, ...rest] = articles;

  return (
    <div className="pb-8">
      <PageHeader light="The" bold="Edit">
        <p>
          Our most opinionated writing: essays, advice and the hotels we&apos;d send you
          to for a specific reason, from a once-in-a-lifetime pool to a honeymoon
          you&apos;ll never stop talking about.
        </p>
      </PageHeader>

      <nav aria-label="Hotel collections" className="mt-8 flex flex-wrap justify-center gap-2">
        {collections.map((col) => (
          <a key={col.id} href={`#${col.id}`} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink">
            {col.label}
          </a>
        ))}
      </nav>

      <div className="bleed mt-12">
        <PhotoTile
          href={`/the-edit/${lead.slug}`}
          image={lead.heroImage}
          alt={lead.imageAlt ?? lead.title}
          title={lead.title}
          note={lead.dek}
          className="min-h-[28rem] px-4 lg:min-h-[40rem]"
          large
          sizes="100vw"
        />
      </div>

      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {rest.map((a) => (
          <StoryCard
            key={a.slug}
            heading="h2"
            story={{ href: `/the-edit/${a.slug}`, title: a.title, label: a.kicker, image: a.cardImage, alt: a.imageAlt ?? a.title, meta: `${a.author}, ${a.readTime} min read` }}
          />
        ))}
      </div>

      <div className="mt-24 space-y-24 lg:mt-32 lg:space-y-32">
        {collections.map((col) => (
          <section key={col.id} id={col.id} className="scroll-mt-10">
            <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[1.2fr_1fr]">
              <h2 className="font-display text-4xl leading-none font-semibold tracking-[-0.03em] text-ink sm:text-6xl">{col.title}</h2>
              <p className="text-lg leading-relaxed text-ink-soft">{col.blurb}</p>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {col.slugs.map((slug) => {
                const hotel = hotels.find((item) => item.slug === slug);
                return hotel ? <HotelCard key={slug} hotel={hotel} size="lg" /> : null;
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
