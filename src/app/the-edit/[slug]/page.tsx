import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, getArticle } from "@/content/articles";
import { getHotel } from "@/content/hotels";
import HotelCard from "@/components/HotelCard";
import SectionHeading from "@/components/SectionHeading";
import StoryCard from "@/components/StoryCard";
import StoryPage from "@/components/StoryPage";
import EditorialReferences from "@/components/EditorialReferences";
import JsonLd, { articleSchema, breadcrumbSchema, editorialDateToISO } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehotellife.com";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Not found" };
  return {
    title: article.title,
    alternates: { canonical: `/the-edit/${article.slug}` },
    description: article.excerpt,
    keywords: article.keywords ?? [article.kicker, "luxury hotel editorial", "hotel advice", "The Hotel Life"],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `/the-edit/${article.slug}`,
      publishedTime: editorialDateToISO(article.date),
      modifiedTime: editorialDateToISO(article.updated ?? article.date),
      authors: [article.author],
      images: [{ url: article.heroImage, alt: article.imageAlt ?? article.title }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [article.heroImage] },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = article.hotelSlugs.map(getHotel).filter((hotel) => hotel !== undefined);
  const position = articles.findIndex((a) => a.slug === slug);
  const following = [1, 2, 3, 4].map((step) => articles[(position + step) % articles.length]);
  const next = following[0];
  const more = following.slice(1);

  return (
    <article className="pb-8">
      <JsonLd
        data={articleSchema({
          path: `/the-edit/${article.slug}`,
          title: article.title,
          excerpt: article.excerpt,
          author: article.author,
          date: article.date,
          updated: article.updated,
          sources: article.sources,
          image: article.heroImage,
          imageAlt: article.imageAlt,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "The Edit", path: "/the-edit" },
          { name: article.title, path: `/the-edit/${article.slug}` },
        ])}
      />
      <StoryPage
        story={article}
        label={article.kicker}
        path={`/the-edit/${article.slug}`}
        siteUrl={SITE_URL}
        sponsor="nikhaar"
        hotels={related}
        next={{ href: `/the-edit/${next.slug}`, title: next.title, image: next.heroImage, alt: next.imageAlt ?? next.title, kind: "Read next" }}
      >
        <EditorialReferences sources={article.sources} relatedReading={article.relatedReading} />
      </StoryPage>

      {/* Hotels referenced */}
      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading light="Hotels" bold="worth a look" />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((h) => <HotelCard key={h.slug} hotel={h} />)}
          </div>
        </section>
      )}

      {/* More reading */}
      <section className="mt-20">
        <SectionHeading light="More from" bold="The Edit" href="/the-edit" link="All stories" />
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {more.map((a) => (
            <StoryCard key={a.slug} story={{ href: `/the-edit/${a.slug}`, title: a.title, label: a.kicker, image: a.cardImage, alt: a.imageAlt ?? a.title }} />
          ))}
        </div>
      </section>

    </article>
  );
}
