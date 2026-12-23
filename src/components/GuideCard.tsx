import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/content/guides";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link href={`/guides/${guide.slug}`} className="card-zoom group block">
      <div className="relative aspect-[3/2] overflow-hidden bg-paper-2">
        <Image
          src={guide.cardImage}
          alt={guide.imageAlt ?? `Travel guide to ${guide.destination}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="pt-4">
        <span className="eyebrow text-ink-muted">{guide.destination}</span>
        <h3 className="font-display mt-1 text-xl font-medium leading-tight text-ink transition-colors group-hover:text-brass-deep">
          {guide.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{guide.dek}</p>
        <p className="mt-3 text-xs font-medium text-ink-muted">
          {guide.author} · {guide.readTime} min read · {guide.date}
        </p>
      </div>
    </Link>
  );
}
