import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { guides, getGuide } from "@/content/guides";
import { getHotel } from "@/content/hotels";
import { Stars } from "@/components/HotelCard";
import { primaryBookingLink } from "@/lib/affiliate";
import StoryPage from "@/components/StoryPage";
import BookingLink from "@/components/BookingLink";
import EditorialReferences from "@/components/EditorialReferences";
import JsonLd, { articleSchema, breadcrumbSchema, editorialDateToISO } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehotellife.com";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Not found" };
  return {
    title: guide.title,
    alternates: { canonical: `/guides/${guide.slug}` },
    description: guide.excerpt,
    keywords: guide.slug === "where-to-stay-in-singapore"
      ? ["where to stay in Singapore", "best areas to stay in Singapore", "Singapore hotel neighbourhoods", "Singapore luxury hotel guide"]
      : [`${guide.destination} travel guide`, `where to stay in ${guide.destination}`, `${guide.destination} itinerary`, "luxury travel guide"],
    openGraph: { title: guide.title, description: guide.excerpt, type: "article", url: `/guides/${guide.slug}`, publishedTime: editorialDateToISO(guide.date), modifiedTime: editorialDateToISO(guide.updated ?? guide.date), authors: [guide.author], images: [{ url: guide.heroImage, alt: guide.imageAlt ?? `Travel guide to ${guide.destination}` }] },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.excerpt, images: [guide.heroImage] },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const stayHotels = guide.hotelSlugs.map(getHotel).filter((hotel) => hotel !== undefined);
  const next = guides[(guides.findIndex((g) => g.slug === slug) + 1) % guides.length];

  return (
    <article className="pb-8">
      <JsonLd
        data={articleSchema({
          path: `/guides/${guide.slug}`,
          title: guide.title,
          excerpt: guide.excerpt,
          author: guide.author,
          date: guide.date,
          updated: guide.updated,
          sources: guide.sources,
          image: guide.heroImage,
          imageAlt: guide.imageAlt,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />
      <StoryPage
        story={guide}
        label={guide.destination}
        path={`/guides/${guide.slug}`}
        siteUrl={SITE_URL}
        sponsor="hacoco"
        hotels={stayHotels}
        next={{ href: `/guides/${next.slug}`, title: next.title, image: next.heroImage, alt: next.imageAlt ?? `Travel guide to ${next.destination}`, kind: "Next guide" }}
        intro={guide.slug === "where-to-stay-in-singapore" ? (
          <p className="mb-8 leading-relaxed text-ink-soft">
            Already chosen your neighbourhood? Compare <Link href="/best-hotels/singapore" className="font-semibold text-brass-deep hover:underline">our ten best hotels in Singapore</Link>, with a reason to book and a caveat for each.
          </p>
        ) : undefined}
      >
        {/* Where to stay - links into hotel reviews */}
        {stayHotels.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-5xl"><span className="font-light">Where </span><span className="font-semibold">to stay</span></h2>
            <div className="mt-8 space-y-6 border-t border-line pt-6">
              {stayHotels.map(
                (h) =>
                  h && (
                    <div
                      key={h.slug}
                      className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line pb-5 last:border-0 last:pb-0"
                    >
                      <Link
                        href={`/hotels/${h.slug}`}
                        className="group flex min-w-0 flex-1 gap-4"
                      >
                        <div className="relative h-24 w-28 shrink-0 overflow-hidden sm:h-28 sm:w-40">
                          <Image src={h.cardImage} alt={h.imageAlt ?? `${h.name} in ${h.city}`} fill className="object-cover" sizes="160px" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-sm text-ink-soft">
                            {h.city}, {h.country}
                          </span>
                          <h3 className="font-display text-xl font-semibold leading-tight text-ink group-hover:text-brass-deep">
                            {h.name}
                          </h3>
                          <div className="mt-1 flex items-center gap-3">
                            <Stars rating={h.rating} />
                            <span className="text-xs text-ink-muted">
                              {h.status === "restoration" ? "Closed for restoration" : h.priceFrom !== undefined ? `Indicative from $${h.priceFrom.toLocaleString()}` : "Check rates for your dates"}
                            </span>
                          </div>
                        </div>
                      </Link>
                      {h.status !== "restoration" && <BookingLink
                        href={primaryBookingLink(h).url}
                        hotel={h.slug}
                        network={primaryBookingLink(h).network}
                        tracked={primaryBookingLink(h).tracked}
                        placement="guide-list"
                        className="shrink-0 rounded-full border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                      >
                        Check availability
                      </BookingLink>}
                    </div>
                  )
              )}
            </div>
            <p className="mt-5 text-sm text-ink-muted">
              Some booking links are affiliate links. We may earn a commission,
              at no cost to you. It never affects our reviews.
            </p>
          </div>
        )}
        <EditorialReferences sources={guide.sources} relatedReading={guide.relatedReading} />
      </StoryPage>
    </article>
  );
}
