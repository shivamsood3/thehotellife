import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, getArticle } from "@/content/articles";
import { getHotel } from "@/content/hotels";
import HotelCard from "@/components/HotelCard";
import SectionHeading from "@/components/SectionHeading";
import StoryCard from "@/components/StoryCard";
import ShareWhatsApp from "@/components/ShareWhatsApp";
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

  const related = article.hotelSlugs.map(getHotel).filter(Boolean);
  const more = articles.filter((a) => a.slug !== slug).slice(0, 3);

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
      {/* Hero */}
      <header className="pt-10 text-center lg:pt-16">
        <p className="text-lg text-ink-soft">{article.kicker}</p>
        <h1 className="font-display mx-auto mt-3 max-w-4xl text-4xl leading-[1] font-semibold tracking-[-0.035em] text-ink sm:text-6xl">
          {article.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-snug text-balance text-ink-soft sm:text-xl">{article.dek}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-ink-soft">
          <span>
            By <span className="font-semibold text-ink">{article.author}</span>
          </span>
          <span>{article.updated ? `Updated ${article.updated}` : article.date}</span>
          <span>{article.readTime} min read</span>
          <ShareWhatsApp url={`${SITE_URL}/the-edit/${article.slug}`} title={article.title} />
        </div>
      </header>
      <div className="relative -mx-4 mt-8 aspect-[4/3] overflow-hidden bg-paper-2 sm:-mx-6 sm:aspect-[16/9] lg:mx-0 lg:mt-12">
        <Image src={article.heroImage} alt={article.imageAlt ?? article.title} fill preload className="object-cover" sizes="(max-width: 1024px) 100vw, 1000px" />
      </div>

      {article.imageCredit && article.imageCreditUrl && (
        <p className="mt-2 text-xs text-ink-muted">
          Image: <a href={article.imageCreditUrl} target="_blank" rel="noopener noreferrer" className="underline">{article.imageCredit}</a>
        </p>
      )}


      {/* Body */}
      <div className="mx-auto mt-8 max-w-2xl">

        <div className="prose-editorial mt-8">
          {article.sections.map((section, i) => (
            <div key={i}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-2xl"><EditorialReferences sources={article.sources} relatedReading={article.relatedReading} /></div>
      {/* Hotels referenced */}
      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading light="Hotels" bold="worth a look" />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((h) => h && <HotelCard key={h.slug} hotel={h} />)}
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
