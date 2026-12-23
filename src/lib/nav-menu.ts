import { collections } from "@/content/collections";
import { destinations } from "@/content/destinations";
import { hotels } from "@/content/hotels";
import { cityEntries } from "@/lib/cities";

/** Shown with a photograph in the menus; every other city follows as text. */
const LEAD_CITIES = ["jaipur", "paris", "new-york", "london", "goa", "hong-kong"];

/**
 * What the menus need and nothing more. The header is a client component, so
 * importing the full hotel content there would ship every review to the browser.
 */
export const navMenu = {
  hotelCount: hotels.length,
  collections: collections.flatMap(({ id, label, slugs, cover }) => {
    const hotel = hotels.find((item) => item.slug === (cover ?? slugs[0]));
    return hotel ? [{ id, label, image: hotel.cardImage }] : [];
  }),
  regions: destinations.map(({ slug, name, region }) => ({
    slug,
    name,
    region,
    count: hotels.filter((hotel) => hotel.region === region).length,
  })),
  leadCities: LEAD_CITIES.flatMap((slug) => {
    const city = cityEntries.find((entry) => entry.slug === slug);
    return city ? [{ slug, name: city.city, image: city.image }] : [];
  }),
  moreCities: cityEntries
    .filter((entry) => !LEAD_CITIES.includes(entry.slug))
    .map(({ slug, city }) => ({ slug, name: city })),
};

export type NavMenu = typeof navMenu;
