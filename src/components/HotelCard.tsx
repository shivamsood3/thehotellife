import Image from "next/image";
import Link from "next/link";
import Title from "@/components/Title";
import type { Hotel } from "@/content/hotels";

export function Stars({ rating }: { rating?: number }) {
  if (rating === undefined) return null;
  return (
    <span className="inline-flex items-center gap-1 text-brass-deep" aria-label={`${rating} out of 5`}>
      <span className="inline-flex gap-[0.12rem] text-[0.7rem]" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.max(0, Math.min(1, rating - index)) * 100;
          return (
            <span key={index} className="relative inline-block text-line">
              ★
              <span
                className="absolute inset-y-0 left-0 overflow-hidden text-brass-deep"
                style={{ width: `${fill}%` }}
              >
                ★
              </span>
            </span>
          );
        })}
      </span>
      <span className="font-sans text-xs font-semibold text-ink-soft">{rating.toFixed(1)}</span>
    </span>
  );
}

/** Only what a card shows, so client pages can receive it without the full review. */
export type HotelCardData = Pick<
  Hotel,
  "slug" | "name" | "city" | "country" | "cardImage" | "imageAlt" | "rating" | "excerpt" | "status" | "priceFrom"
>;

export default function HotelCard({
  hotel,
  size = "md",
  heading: Heading = "h3",
}: {
  hotel: HotelCardData;
  size?: "sm" | "md" | "lg";
  heading?: "h2" | "h3";
}) {
  const aspect = size === "lg" ? "aspect-[4/5]" : size === "sm" ? "aspect-[3/2]" : "aspect-[4/3]";

  return (
    <Link href={`/hotels/${hotel.slug}`} className="card-zoom group block">
      <div className={`relative ${aspect} overflow-hidden bg-paper-2`}>
        <Image
          src={hotel.cardImage}
          alt={hotel.imageAlt ?? `${hotel.name} in ${hotel.city}, ${hotel.country}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-ink-soft">
            {hotel.city}, {hotel.country}
          </span>
          <Stars rating={hotel.rating} />
        </div>
        <Heading className="font-display mt-1 text-2xl leading-[1.08] text-ink transition-colors group-hover:text-brass-deep">
          <Title>{hotel.name}</Title>
        </Heading>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{hotel.excerpt}</p>
        {(hotel.status === "restoration" || hotel.priceFrom !== undefined) && (
          <p className="mt-3 text-xs font-medium text-ink-muted">
            {hotel.status === "restoration" ? "Closed for restoration" : <>Indicative from <span className="text-ink">${hotel.priceFrom!.toLocaleString()}</span> / night</>}
          </p>
        )}
      </div>
    </Link>
  );
}
