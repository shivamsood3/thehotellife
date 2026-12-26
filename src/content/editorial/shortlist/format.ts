import type { Hotel, Region } from "../../hotels";
import { shortlistPhotos } from "./photos";

const reviewed = "2026-12-23";
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

interface City { city: string; country: string; region: Region; list: string; guide?: { label: string; url: string } }

const cities = {
  "new-york": { city: "New York", country: "United States", region: "The Americas", list: "New York", guide: { label: "New York for people who have done New York", url: "/guides/new-york-for-people-who-have-done-new-york" } },
  paris: { city: "Paris", country: "France", region: "Europe", list: "Paris", guide: { label: "Where to stay in Paris", url: "/guides/where-to-stay-in-paris" } },
  london: { city: "London", country: "United Kingdom", region: "Europe", list: "London", guide: { label: "Where to stay in London", url: "/guides/where-to-stay-in-london" } },
  "hong-kong": { city: "Hong Kong", country: "Hong Kong SAR", region: "Asia", list: "Hong Kong", guide: { label: "Where to stay in Hong Kong", url: "/guides/where-to-stay-in-hong-kong" } },
  singapore: { city: "Singapore", country: "Singapore", region: "Asia", list: "Singapore", guide: { label: "Where to stay in Singapore", url: "/guides/where-to-stay-in-singapore" } },
  bangkok: { city: "Bangkok", country: "Thailand", region: "Asia", list: "Bangkok", guide: { label: "Bangkok for people who think they know it", url: "/guides/bangkok-for-people-who-think-they-know-it" } },
  udaipur: { city: "Udaipur", country: "India", region: "Asia", list: "Udaipur", guide: { label: "Rajasthan by road", url: "/guides/rajasthan-by-road" } },
  jodhpur: { city: "Jodhpur", country: "India", region: "Asia", list: "Jodhpur", guide: { label: "Rajasthan by road", url: "/guides/rajasthan-by-road" } },
  jaipur: { city: "Jaipur", country: "India", region: "Asia", list: "Jaipur", guide: { label: "Rajasthan by road", url: "/guides/rajasthan-by-road" } },
  goa: { city: "Goa", country: "India", region: "Asia", list: "Goa", guide: { label: "Where to stay in Goa", url: "/guides/where-to-stay-in-goa" } },
  "new-delhi": { city: "New Delhi", country: "India", region: "Asia", list: "New Delhi" },
  mumbai: { city: "Mumbai", country: "India", region: "Asia", list: "Mumbai", guide: { label: "Where to stay in Mumbai", url: "/guides/where-to-stay-in-mumbai" } },
  "destination-wedding-hotels-india": { city: "India", country: "India", region: "Asia", list: "India for a wedding" },
} satisfies Record<string, City>;

export interface ShortlistReview {
  slug: string;
  name: string;
  /** Written by Shivam Sood; otherwise Zinnia Thapar. */
  shivam?: true;
  list: keyof typeof cities;
  city?: string;
  category: string;
  tagline: string;
  excerpt: string;
  /** Four "Label: value" lines. */
  facts: [string, string, string, string];
  standout: string;
  url: string;
  /** Pages the facts were checked against, as [label, address]. */
  sources: [string, string][];
  /** ISO date of the latest fact check, when later than the original batch. */
  checked?: string;
  /** True when the hotel's own site could not be read and published sources were used. */
  published?: true;
  chain?: Hotel["chain"];
  hotelsUrl?: string;
  /** Used only when the hotel has no Hotels.com page. */
  bookingUrl?: string;
  /** "## Heading" lines, each followed by one paragraph per line. */
  text: string;
}

const parse = (text: string) =>
  text.trim().split(/^## /m).filter(Boolean).map((part) => {
    const [heading, ...body] = part.trim().split("\n").map((line) => line.trim()).filter(Boolean);
    return { heading, body };
  });

/**
 * The publisher confirmed on 23 December 2026 that Zinnia Thapar and Shivam
 * Sood stayed at the hotels they sign here. Practical details come from the
 * sources listed on each page. Personal observations are deliberately absent
 * until the writers supply them: never invent them.
 */
export const shortlistReview = (entry: ShortlistReview): Hotel => {
  const place: City = cities[entry.list];
  const author = entry.shivam ? "Shivam Sood" : "Zinnia Thapar";
  const [year, month, day] = (entry.checked ?? reviewed).split("-").map(Number);
  const checked = `${months[month - 1]} ${day}, ${year}`;
  const photo = shortlistPhotos[entry.slug];
  if (!photo) throw new Error(`No photograph listed for ${entry.slug}`);
  return {
    slug: entry.slug,
    name: entry.name,
    city: entry.city ?? place.city,
    country: place.country,
    region: place.region,
    category: entry.category,
    author,
    tagline: entry.tagline,
    excerpt: entry.excerpt,
    year: "December 23, 2026",
    factChecked: checked,
    heroImage: photo.src,
    cardImage: photo.src,
    imageAlt: photo.alt,
    imageCredit: { label: photo.credit, url: photo.page, prefix: photo.place && "Photograph of the area, not the hotel" },
    heroObjectPosition: photo.position,
    directBookingUrl: entry.url,
    chain: entry.chain,
    chainUrl: entry.chain && entry.url,
    hotelsUrl: entry.hotelsUrl,
    bookingUrl: entry.bookingUrl,
    quickFacts: entry.facts.map((fact) => {
      const at = fact.indexOf(": ");
      return { label: fact.slice(0, at), value: fact.slice(at + 2) };
    }),
    standout: entry.standout,
    factCheckNote: `${author} has stayed at this hotel. The main practical details were checked against ${entry.published ? "published sources, including those listed below," : "the hotel's own website"} on ${day} ${months[month - 1]} ${year}. No rate was checked. This review covers choosing and booking the hotel; it does not score service or food.`,
    factCheckSources: entry.sources.map(([label, url]) => ({ label, url })),
    relatedReading: [
      { label: `The best hotels in ${place.list}`, url: `/best-hotels/${entry.list}` },
      ...(place.guide ? [place.guide] : []),
    ],
    sections: parse(entry.text),
  };
};
