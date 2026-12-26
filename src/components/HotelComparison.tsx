import type { BestHotelsList } from "@/content/best-hotels";

const columns = [
  ["area", "Area"],
  ["station", "Nearest station"],
  ["rooms", "Rooms"],
  ["smallest", "Smallest room"],
  ["pool", "Pool"],
] as const;

export default function HotelComparison({ list }: { list: BestHotelsList }) {
  const hotels = list.hotels.filter((hotel) => hotel.facts);
  if (!hotels.length) return null;

  return (
    <section className="mt-16 lg:mt-20" aria-labelledby="compare">
      <h2 id="compare" className="font-display text-3xl font-semibold text-ink">
        Compare the ten hotels
      </h2>
      <div
        role="region"
        aria-labelledby="compare"
        tabIndex={0}
        className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        <table className="w-full min-w-[54rem] border-collapse text-left text-[0.95rem] leading-snug">
          <thead>
            <tr className="border-b border-ink text-sm text-ink">
              <th scope="col" className="py-3 pr-4 font-semibold">Hotel</th>
              {columns.map(([key, label]) => (
                <th key={key} scope="col" className="py-3 pr-4 font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel.rank} className="border-b border-line align-top">
                <th scope="row" className="py-3.5 pr-4 font-semibold text-ink">
                  <a href={`#hotel-${hotel.rank}`} className="flex gap-3 hover:text-brass-deep">
                    <span className="w-5 shrink-0 text-right">{hotel.rank}</span>
                    {hotel.name}
                  </a>
                </th>
                {columns.map(([key]) => (
                  <td key={key} className="py-3.5 pr-4 text-ink-soft">{hotel.facts?.[key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">
        Checked in {list.updated} against hotel websites and other published sources. Smallest room means the
        smallest size I could find published. &ldquo;Ask the hotel&rdquo; means I could not confirm a figure.
      </p>
    </section>
  );
}
