import StoryCard from "@/components/StoryCard";
import type { Guide } from "@/content/guides";

export default function GuideCard({ guide, heading }: { guide: Guide; heading?: "h2" | "h3" }) {
  return (
    <StoryCard
      heading={heading}
      story={{
        href: `/guides/${guide.slug}`,
        title: guide.title,
        label: guide.destination,
        image: guide.cardImage,
        alt: guide.imageAlt ?? `Travel guide to ${guide.destination}`,
        meta: `${guide.author}, ${guide.readTime} min read`,
      }}
    />
  );
}
