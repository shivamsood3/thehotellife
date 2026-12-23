import { bestHotelsLists } from "@/content/best-hotels";
import type { CityEntry } from "@/components/CityIndex";

/** Photographs of the city itself, preferred over a list's hero image. */
const CITY_IMAGES: Record<string, string> = {
  "new-york": "/cities/new-york.jpg",
  paris: "/cities/paris.jpg",
  london: "/cities/london.jpg",
  "hong-kong": "/cities/hong-kong.jpg",
  singapore: "/cities/singapore.jpg",
  bangkok: "/cities/bangkok.jpg",
  udaipur: "/cities/udaipur.jpg",
  jodhpur: "/cities/jodhpur.jpg",
  jaipur: "/cities/jaipur.jpg",
  goa: "/cities/goa.jpg",
  "new-delhi": "/cities/new-delhi.jpg",
  mumbai: "/cities/mumbai.jpg",
};

/** Every ranked city list, in slim form. Themed lists are not cities. */
export const cityEntries: CityEntry[] = bestHotelsLists
  .filter((list) => !list.theme)
  .map((list) => ({
    slug: list.slug,
    city: list.destination,
    country: list.country,
    image: CITY_IMAGES[list.slug] ?? list.heroImage,
    alt: list.heroAlt ?? `${list.destination}, ${list.country}`,
  }));
