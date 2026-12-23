import { Fragment } from "react";
import PhotoHero from "@/components/PhotoHero";
import PhotoTile from "@/components/PhotoTile";
import ShareWhatsApp from "@/components/ShareWhatsApp";
import { EditorialSponsorMobile, EditorialSponsorRail, type EditorialSponsorBrand } from "@/components/Ads";
import type { Hotel } from "@/content/hotels";
import { pullQuote } from "@/lib/pull-quotes";

interface Story {
  slug: string;
  title: string;
  dek: string;
  author: string;
  date: string;
  updated?: string;
  readTime: number;
  heroImage: string;
  imageAlt?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
  sections: { heading?: string; body: string[] }[];
}

/** Pictures drawn as diagrams, or too small to fill a screen. */
const FRAMED = new Set(["/editorial/hotel-booking-channels.png", "/guides/doha-corniche-zairon-cc-by-4.jpg"]);

const large = (src: string) => (src.includes("images.unsplash.com") ? src.replace(/([?&]w=)\d+/, "$12400") : src);

/**
 * The long read shared by The Edit and the guides: headline on the photograph,
 * chapters beside the text, and one hotel and one line of the story to
 * interrupt it.
 */
export default function StoryPage({
  story,
  label,
  path,
  siteUrl,
  sponsor,
  hotels,
  next,
  intro,
  children,
}: {
  story: Story;
  label: string;
  path: string;
  siteUrl: string;
  sponsor: EditorialSponsorBrand;
  hotels: Hotel[];
  next: { href: string; title: string; image: string; alt: string; kind: string };
  intro?: React.ReactNode;
  /** Follows the text, in the reading column. */
  children?: React.ReactNode;
}) {
  const chapters = story.sections.flatMap((section, i) => (section.heading ? [{ heading: section.heading, id: `part-${i}` }] : []));
  const quote = pullQuote(story.slug, story.sections);
  // The hotel picture sits a third of the way in, clear of the quote.
  let photoAfter = Math.max(1, Math.floor(story.sections.length / 3));
  if (quote && photoAfter === quote.after) photoAfter -= 1;
  const feature = hotels.find((hotel) => hotel.heroImage !== story.heroImage && !hotel.heroImage.endsWith(".svg") && hotel.status !== "restoration");

  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <PhotoHero image={large(story.heroImage)} alt={story.imageAlt ?? story.title} framed={FRAMED.has(story.heroImage)}>
        <p className="text-lg">{label}</p>
        <h1 className="font-display mt-3 text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
          {story.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-snug text-balance sm:text-xl">{story.dek}</p>
      </PhotoHero>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line py-5 text-sm text-ink-soft">
        <span>
          By <span className="font-semibold text-ink">{story.author}</span>
        </span>
        <span>{story.updated ? `Updated ${story.updated}` : story.date}</span>
        <span>{story.readTime} min read</span>
        {story.imageCredit && story.imageCreditUrl && (
          <span className="text-xs text-ink-muted">
            Image: <a href={story.imageCreditUrl} target="_blank" rel="noopener noreferrer" className="underline">{story.imageCredit}</a>
          </span>
        )}
        <ShareWhatsApp url={`${siteUrl}${path}`} title={story.title} className="sm:ml-auto" />
      </div>

      <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)_300px] xl:gap-16">
        <div className="hidden lg:block">
          {chapters.length > 2 && (
            <nav aria-label="In this story" className="sticky top-[calc(var(--nav-offset)+2rem)] transition-[top] duration-300">
              <p className="font-semibold text-ink">In this story</p>
              <ul className="mt-3 space-y-2.5">
                {chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <a href={`#${chapter.id}`} className="block text-[0.95rem] leading-snug text-ink-soft hover:text-brass-deep">{chapter.heading}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="mx-auto w-full max-w-[44rem] min-w-0">
          {intro}
          <div className="prose-editorial prose-story">
            {story.sections.map((section, i) => (
              <Fragment key={i}>
                <div>
                  {section.heading && <h2 id={`part-${i}`}>{section.heading}</h2>}
                  {section.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
                {quote?.after === i && <blockquote>{quote.quote}</blockquote>}
                {feature && photoAfter === i && (
                  <aside className="my-12" aria-label="Hotel in this story">
                    <PhotoTile
                      href={`/hotels/${feature.slug}`}
                      image={feature.heroImage}
                      alt={feature.imageAlt ?? `${feature.name} in ${feature.city}`}
                      title={feature.name}
                      note="Read our review"
                      className="aspect-[4/3] sm:aspect-[3/2]"
                      heading="h3"
                      sizes="(max-width: 768px) 100vw, 704px"
                    />
                  </aside>
                )}
              </Fragment>
            ))}
          </div>
          {children}
        </div>

        <div className="hidden xl:block">
          <div className="sticky top-(--nav-offset) transition-[top] duration-300"><EditorialSponsorRail brand={sponsor} /></div>
        </div>
      </div>

      <div className="mt-14 xl:hidden"><EditorialSponsorMobile brand={sponsor} /></div>

      <div className="bleed mt-20 lg:mt-28">
        <PhotoTile
          href={next.href}
          image={large(next.image)}
          alt={next.alt}
          title={next.title}
          note={next.kind}
          className="min-h-[24rem] lg:min-h-[34rem]"
          large
          sizes="100vw"
        />
      </div>
    </>
  );
}
