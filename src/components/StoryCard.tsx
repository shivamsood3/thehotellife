import Image from "next/image";
import Link from "next/link";

export interface StoryCardData {
  href: string;
  title: string;
  label: string;
  image: string;
  alt: string;
  meta?: string;
}

/** Guides and stories share one card: picture, subject, title, reading time. */
export default function StoryCard({ story, heading: Heading = "h3" }: { story: StoryCardData; heading?: "h2" | "h3" }) {
  return (
    <Link href={story.href} className="card-zoom group block">
      <div className="relative aspect-[3/2] overflow-hidden bg-paper-2">
        <Image src={story.image} alt={story.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </div>
      <p className="mt-4 text-sm text-ink-soft">{story.label}</p>
      <Heading className="font-display mt-1 text-2xl font-semibold leading-[1.1] text-ink group-hover:text-brass-deep">{story.title}</Heading>
      {story.meta && <p className="mt-2 text-sm text-ink-muted">{story.meta}</p>}
    </Link>
  );
}
