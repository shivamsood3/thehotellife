import type { MetadataRoute } from "next";
import { hotels } from "@/content/hotels";
import { guides } from "@/content/guides";
import { destinations } from "@/content/destinations";
import { articles } from "@/content/articles";
import { bestHotelsLists } from "@/content/best-hotels";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehotellife.com"
).replace(/\/$/, "");

function absoluteUrl(value: string): string {
  const url = value.startsWith("http") ? value : `${SITE_URL}${value}`;
  // Next 16.3 currently writes image URLs into the generated XML without
  // escaping query-string separators. A raw ampersand makes the entire
  // sitemap invalid, so provide the XML entity explicitly.
  return url.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
}

/**
 * lastmod must reflect when the *content* changed, not when the site was
 * built. Stamping every URL with build time tells Google all 107 pages
 * changed on every deploy, and Google responds by ignoring lastmod
 * altogether, which costs us crawl prioritisation. So derive it from each
 * piece's own review or publication date instead.
 */
function contentDate(value: string | undefined, fallback: string): Date {
  // Content dates look like "August 2026" or "March 2026".
  const parsed = value ? Date.parse(/^[A-Za-z]+ \d{4}$/.test(value) ? `1 ${value}` : value) : NaN;
  const date = new Date(Number.isNaN(parsed) ? fallback : parsed);
  // Some reviews carry a cover date slightly ahead of today. A lastmod in
  // the future is treated as untrustworthy, so never claim one.
  const today = new Date();
  return date > today ? today : date;
}

/** Stable date for evergreen pages whose copy rarely changes. */
const EVERGREEN = new Date("2026-09-04T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/hotels", priority: 0.9 },
    { path: "/destinations", priority: 0.8 },
    { path: "/best-hotels", priority: 0.8 },
    { path: "/guides", priority: 0.8 },
    { path: "/the-edit", priority: 0.8 },
    { path: "/about", priority: 0.5 },
    { path: "/how-we-review", priority: 0.5 },
    { path: "/editorial-standards", priority: 0.5 },
    { path: "/authors/zinnia-thapar", priority: 0.5 },
  ];

  // Advertise, newsletter, contact, privacy and terms are deliberately NOT
  // nominated here. They stay indexable and footer-linked, but a site Google
  // is still rationing crawl budget for should spend every slot in the
  // sitemap on editorial pages. Boilerplate that ranks for nothing competes
  // with reviews for the same limited number of fetches.

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map(
    ({ path, priority }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: EVERGREEN,
      changeFrequency: path === "" ? "daily" : "monthly",
      priority,
    }),
  );

  const hotelEntries: MetadataRoute.Sitemap = hotels.map((h) => ({
    url: `${SITE_URL}/hotels/${h.slug}`,
    lastModified: contentDate(h.updated ?? h.factChecked ?? h.year, "2026-08-01"),
    changeFrequency: "monthly",
    priority: 0.8,
    images: [absoluteUrl(h.heroImage)],
  }));

  const guideEntries: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: contentDate(g.updated ?? g.date, "2026-08-01"),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [absoluteUrl(g.heroImage)],
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/the-edit/${a.slug}`,
    lastModified: contentDate(a.updated ?? a.date, "2026-08-01"),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [absoluteUrl(a.heroImage)],
  }));

  const regionEntries: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${SITE_URL}/destinations/${d.slug}`,
    lastModified: EVERGREEN,
    changeFrequency: "monthly",
    priority: 0.6,
    images: [absoluteUrl(d.heroImage)],
  }));

  const bestHotelsEntries: MetadataRoute.Sitemap = bestHotelsLists.map((list) => ({
    url: `${SITE_URL}/best-hotels/${list.slug}`,
    lastModified: new Date(list.updatedISO),
    changeFrequency: "monthly",
    priority: 0.9,
    images: [absoluteUrl(list.heroImage)],
  }));

  // Search, thank-you, error and API routes are intentionally omitted:
  // they are utilities rather than canonical editorial landing pages and
  // carry noindex or non-200 responses where appropriate.
  return [
    ...staticEntries,
    ...hotelEntries,
    ...guideEntries,
    ...articleEntries,
    ...regionEntries,
    ...bestHotelsEntries,
  ];
}
