"use client";

import { useSearchParams } from "next/navigation";
import HotelCard, { type HotelCardData } from "@/components/HotelCard";

export type BrowserHotel = HotelCardData & { region: string };

function set(params: URLSearchParams, key: string, value: string) {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  if (key === "region") next.delete("country");
  const query = next.toString();
  // replaceState keeps useSearchParams in step without a server round trip.
  window.history.replaceState(null, "", query ? `/hotels?${query}` : "/hotels");
}

/** Every review with filters. Choices live in the address, so Back keeps them. */
export default function HotelBrowser({ hotels, regions }: { hotels: BrowserHotel[]; regions: string[] }) {
  const params = useSearchParams();
  return <Browser hotels={hotels} regions={regions} params={params} />;
}

/** The unfiltered view, rendered into the static page. */
export function HotelBrowserFallback({ hotels, regions }: { hotels: BrowserHotel[]; regions: string[] }) {
  return <Browser hotels={hotels} regions={regions} params={new URLSearchParams()} />;
}

function Browser({ hotels, regions, params }: { hotels: BrowserHotel[]; regions: string[]; params: URLSearchParams }) {
  const wanted = params.get("region") ?? "";
  const region = regions.includes(wanted) ? wanted : "";
  const inRegion = hotels.filter((hotel) => !region || hotel.region === region);
  const countries = [...new Set(inRegion.map((hotel) => hotel.country))].sort();
  const wantedCountry = params.get("country") ?? "";
  const country = countries.includes(wantedCountry) ? wantedCountry : "";
  const topRated = params.get("sort") === "rating";
  const shown = inRegion.filter((hotel) => !country || hotel.country === country);
  if (topRated) shown.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

  const select = "pill-select min-w-0 flex-1 rounded-full lg:flex-none border border-line py-2.5 pr-10 pl-5 text-sm font-semibold text-ink hover:border-ink";

  return (
    <div>
      <div className="bleed bleed-pad z-30 border-b border-line bg-paper py-4 lg:sticky lg:top-(--nav-offset) lg:transition-[top] lg:duration-300">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="-mx-4 max-w-[100vw] overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max gap-2" role="group" aria-label="Region">
              {["", ...regions].map((item) => {
                const count = item ? hotels.filter((hotel) => hotel.region === item).length : hotels.length;
                return (
                  <button
                    key={item || "all"}
                    type="button"
                    aria-pressed={region === item}
                    onClick={() => set(params, "region", item)}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      region === item ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
                    }`}
                  >
                    {item || "Everywhere"} <span className="font-normal opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            <select aria-label="Country" value={country} onChange={(event) => set(params, "country", event.target.value)} className={select}>
              <option value="">Any country</option>
              {countries.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select aria-label="Order" value={topRated ? "rating" : ""} onChange={(event) => set(params, "sort", event.target.value)} className={select}>
              <option value="">Our order</option>
              <option value="rating">Top rated first</option>
            </select>
          </div>
        </div>
      </div>
      <p role="status" className="sr-only">{shown.length} hotels shown</p>
      <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((hotel) => (
          <HotelCard key={hotel.slug} hotel={hotel} heading="h2" />
        ))}
      </div>
    </div>
  );
}
