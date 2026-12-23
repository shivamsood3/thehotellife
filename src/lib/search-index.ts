import { hotels, type Hotel } from "@/content/hotels";
import { guides } from "@/content/guides";
import { articles } from "@/content/articles";
import { bestHotelsLists } from "@/content/best-hotels";
import { collections } from "@/content/collections";
import { cityEntries } from "@/lib/cities";
import type { SearchData } from "@/lib/search";

const bestFor = (hotel: Hotel) =>
  hotel.quickFacts.find((fact) => fact.label.toLowerCase() === "best for")?.value ?? "";

const reviewed = new Set(hotels.map((hotel) => hotel.slug));

/** Built on the server and sent slim, so full articles never reach the browser. */
export const searchData: SearchData = {
  hotels: hotels.map((hotel) => ({
    slug: hotel.slug,
    name: hotel.name,
    city: hotel.city,
    country: hotel.country,
    region: hotel.region,
    cardImage: hotel.cardImage,
    imageAlt: hotel.imageAlt,
    rating: hotel.rating,
    excerpt: hotel.excerpt,
    status: hotel.status,
    priceFrom: hotel.priceFrom,
    text: [
      hotel.category,
      hotel.tagline,
      bestFor(hotel),
      ...collections.filter((item) => item.slugs.includes(hotel.slug)).map((item) => `${item.label} ${item.title}`),
    ].join(" "),
  })),
  cities: [
    ...cityEntries.map((city) => ({ ...city, title: `The 10 best hotels in ${city.city}` })),
    ...bestHotelsLists
      .filter((list) => list.theme)
      .map((list) => ({
        slug: list.slug,
        city: list.destination,
        country: list.country,
        image: list.heroImage,
        alt: list.heroAlt ?? list.title,
        title: list.title,
        theme: true,
      })),
  ],
  listed: bestHotelsLists.flatMap((list) =>
    list.hotels
      .filter((entry) => !entry.reviewSlug || !reviewed.has(entry.reviewSlug))
      .map((entry) => ({
        href: `/best-hotels/${list.slug}#hotel-${entry.rank}`,
        name: entry.name,
        place: list.theme ? (entry.city ?? entry.location) : list.destination,
        country: list.country,
        bestFor: entry.bestFor,
        rank: list.theme ? undefined : entry.rank,
      })),
  ),
  stories: [
    ...guides.map((guide) => ({
      kind: "guide" as const,
      href: `/guides/${guide.slug}`,
      title: guide.title,
      label: guide.destination,
      image: guide.cardImage,
      alt: guide.imageAlt ?? `Travel guide to ${guide.destination}`,
      meta: `${guide.readTime} min read`,
      text: `${guide.region} ${guide.dek}`,
    })),
    ...articles.map((article) => ({
      kind: "story" as const,
      href: `/the-edit/${article.slug}`,
      title: article.title,
      label: article.kicker,
      image: article.cardImage,
      alt: article.imageAlt ?? article.title,
      meta: `${article.readTime} min read`,
      text: article.dek,
    })),
  ],
};
