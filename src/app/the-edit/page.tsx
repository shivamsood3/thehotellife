import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hotels } from "@/content/hotels";
import { articles } from "@/content/articles";
import { collections } from "@/content/collections";
import HotelCard from "@/components/HotelCard";

export const metadata: Metadata = {
  alternates: { canonical: "/the-edit" },
  title: "The Edit · Our Most Opinionated Hotel Lists",
  description:
    "Curated collections from The Hotel Life: the best hotel pools, the great grande dames, where to honeymoon, and stays for the design-obsessed.",
};

export default function TheEdit() {
  return (
    <div className="pb-8">
      <header className="mt-10 max-w-2xl">
        <span className="eyebrow">Curated by our editors</span>
        <h1 className="font-display mt-2 text-5xl font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl">
          The Edit
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Our most opinionated lists: the hotels we&apos;d send you to for a specific
          reason, whether that&apos;s a once-in-a-lifetime pool or a honeymoon you&apos;ll
          never stop talking about.
        </p>
      </header>

      <div className="rule-brass mt-8 w-full" />

      {/* ===== ESSAYS & SERVICE PIECES ===== */}
      <section className="mt-14">
        <div className="border-b border-line pb-4">
          <span className="eyebrow">Reading</span>
          <h2 className="font-display mt-1 text-3xl font-medium text-ink">
            Essays and Advice
          </h2>
        </div>

        {/* lead story */}
        <Link
          href={`/the-edit/${articles[0].slug}`}
          className="card-zoom group mt-8 grid gap-8 lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={articles[0].cardImage}
              alt={articles[0].imageAlt ?? articles[0].title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="eyebrow">{articles[0].kicker}</span>
            <h3 className="font-display mt-2 text-3xl font-medium leading-tight text-ink group-hover:text-brass-deep sm:text-4xl">
              {articles[0].title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {articles[0].excerpt}
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              {articles[0].author} · {articles[0].readTime} min read · {articles[0].date}
            </p>
          </div>
        </Link>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {articles.slice(1).map((a) => (
            <Link key={a.slug} href={`/the-edit/${a.slug}`} className="card-zoom group">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={a.cardImage}
                  alt={a.imageAlt ?? a.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <span className="eyebrow mt-4 block">{a.kicker}</span>
              <h3 className="font-display mt-1 text-xl font-medium leading-snug text-ink group-hover:text-brass-deep">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.excerpt}</p>
              <p className="mt-3 text-sm text-ink-muted">
                {a.author} · {a.readTime} min read · {a.date}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="rule-brass mt-20 w-full" />

      <div className="mt-14">
        <div className="border-b border-line pb-4">
          <span className="eyebrow">Collections</span>
          <h2 className="font-display mt-1 text-3xl font-medium text-ink">
            The Lists
          </h2>
        </div>
      </div>

      <div className="mt-12 space-y-20">
        {collections.map((col) => {
          const list = col.slugs
            .map((s) => hotels.find((h) => h.slug === s))
            .filter(Boolean);
          return (
            <div key={col.title} id={col.id} className="scroll-mt-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-medium text-ink">{col.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{col.blurb}</p>
              </div>
              <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((h) => h && <HotelCard key={h.slug} hotel={h} size="sm" />)}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
