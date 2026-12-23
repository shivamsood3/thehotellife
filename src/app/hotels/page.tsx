import type { Metadata } from "next";
import { Suspense } from "react";
import { hotels, regions } from "@/content/hotels";
import HotelBrowser, { HotelBrowserFallback, type BrowserHotel } from "@/components/HotelBrowser";
import PhotoHero from "@/components/PhotoHero";

export const metadata: Metadata = {
  alternates: { canonical: "/hotels" },
  title: "All Hotels · The World's Most Extraordinary Stays",
  description:
    "Every hotel we've reviewed, from grande dames to safari lodges. Honest, in-depth guides to the best places to stay around the world.",
};

const cards: BrowserHotel[] = hotels.map(({ slug, name, city, country, region, cardImage, imageAlt, rating, excerpt, status, priceFrom }) => ({
  slug, name, city, country, region, cardImage, imageAlt, rating, excerpt, status, priceFrom,
}));

const cover = hotels.find((hotel) => hotel.slug === "post-ranch-inn-big-sur") ?? hotels[0];

export default function HotelsIndex() {
  return (
    <div className="pb-8">
      <PhotoHero size="short" image={cover.heroImage} alt={cover.imageAlt ?? `${cover.name}, ${cover.city}`} objectPosition={cover.heroObjectPosition}>
        <h1 className="font-display text-5xl leading-[0.96] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
          <span className="font-light">Every hotel, </span>
          <span className="font-semibold">reviewed</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          The complete index of stays worth crossing the world for, from a silent
          tower above Tokyo to a palazzo hung over the Amalfi Coast.
        </p>
      </PhotoHero>
      <Suspense fallback={<HotelBrowserFallback hotels={cards} regions={regions} />}>
        <HotelBrowser hotels={cards} regions={regions} />
      </Suspense>
    </div>
  );
}
