import type { HotelCardData } from "@/components/HotelCard";
import type { StoryCardData } from "@/components/StoryCard";
import type { CityEntry } from "@/components/CityIndex";

export type SearchHotel = HotelCardData & { region: string; text: string };
export type SearchCity = CityEntry & { title: string; theme?: boolean };
export type SearchStory = StoryCardData & { kind: "guide" | "story"; text: string };
export interface ListedHotel {
  href: string;
  name: string;
  place: string;
  country: string;
  bestFor: string;
  rank?: number;
}
export interface SearchData {
  hotels: SearchHotel[];
  cities: SearchCity[];
  listed: ListedHotel[];
  stories: SearchStory[];
}
export type SearchResults = SearchData;

export const normalise = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const ALIASES: Record<string, string> = {
  nyc: "new york",
  bombay: "mumbai",
  uk: "united kingdom",
  england: "united kingdom",
  usa: "united states",
  america: "united states",
  uae: "united arab emirates",
  honeymoons: "honeymoon",
  pools: "pool",
  weddings: "wedding",
};

/** Words people type around the thing they want. */
const FILLER = new Set(["hotel", "hotels", "resort", "resorts", "in", "at", "the", "a", "of", "for", "with", "near", "best", "top", "luxury", "to", "stay", "stays", "where", "and"]);

export function parseQuery(query: string): string[] {
  const words = normalise(query)
    .split(" ")
    .filter(Boolean)
    .flatMap((word) => (ALIASES[word] ?? word).split(" "));
  const meaningful = words.filter((word) => !FILLER.has(word));
  return meaningful.length ? meaningful : words;
}

/** Name or place matches count for far more than a mention in the copy. */
const STRONG = 6;

function score(terms: string[], fields: [text: string, weight: number][]): number {
  const prepared = fields.map(([text, weight]) => [` ${normalise(text)}`, weight] as const);
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const [text, weight] of prepared) {
      if (weight > best && text.includes(` ${term}`)) best = weight;
    }
    if (!best) return 0;
    total += best;
  }
  return total / terms.length;
}

function rank<T>(items: T[], terms: string[], fields: (item: T) => [string, number][]): { item: T; score: number }[] {
  return items
    .map((item) => ({ item, score: score(terms, fields(item)) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function search(data: SearchData, query: string): SearchResults {
  const terms = parseQuery(query);
  const hotels = rank(data.hotels, terms, (h) => [[h.name, 10], [h.city, 9], [h.country, 8], [h.region, 7], [h.text, 3], [h.excerpt, 1]]);
  const cities = rank(data.cities, terms, (c) => [[c.city, 10], [c.country, 8], [c.title, 7]]);
  const listed = rank(data.listed, terms, (l) => [[l.name, 10], [l.place, 9], [l.country, 8], [l.bestFor, 2]]);
  const stories = rank(data.stories, terms, (s) => [[s.title, 10], [s.label, 9], [s.text, 2]]);

  // Someone who types a place or a name wants that, not every page that
  // happens to mention it. Loose matches only show when nothing matches well.
  const precise = [hotels, cities, listed].some((group) => group.some((entry) => entry.score >= STRONG));
  const keep = <T,>(group: { item: T; score: number }[]) =>
    group.filter((entry) => !precise || entry.score >= STRONG).map((entry) => entry.item);

  return { hotels: keep(hotels), cities: keep(cities), listed: keep(listed), stories: keep(stories) };
}

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** Nearest city, country or hotel name to a misspelt query. */
export function suggest(data: SearchData, query: string): string | undefined {
  const typed = parseQuery(query).join(" ");
  if (typed.length < 4) return undefined;
  const limit = typed.length > 7 ? 3 : 2;
  const names = new Set([
    ...data.cities.map((c) => c.city),
    ...data.hotels.flatMap((h) => [h.city, h.country, h.name]),
  ]);
  let best: { name: string; gap: number } | undefined;
  for (const name of names) {
    const gap = distance(typed, parseQuery(name).join(" "));
    if (gap <= limit && (!best || gap < best.gap)) best = { name, gap };
  }
  return best?.name;
}
