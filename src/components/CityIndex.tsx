"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface CityEntry {
  slug: string;
  city: string;
  country: string;
  image: string;
  alt: string;
}

/**
 * The city rankings as an index. On a pointer device the photograph follows
 * the name under the cursor or keyboard focus; on a phone each row carries
 * its own thumbnail. Every link is in the server-rendered HTML.
 */
export default function CityIndex({ cities }: { cities: CityEntry[] }) {
  const [active, setActive] = useState(0);
  const current = cities[active];

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <ul className="grid gap-x-10 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:content-between">
        {cities.map((city, index) => (
          <li key={city.slug}>
            <Link
              href={`/best-hotels/${city.slug}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`flex items-center gap-4 py-3 text-ink transition-colors lg:py-2.5 ${
                index === active ? "lg:text-ink" : "lg:text-ink/45"
              } lg:hover:text-ink`}
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden bg-paper-2 lg:hidden">
                <Image src={city.image} alt="" fill className="object-cover" sizes="56px" />
              </span>
              <span className="font-display text-3xl font-semibold leading-none lg:text-[2.6rem]">
                <span className="sr-only">10 best hotels in </span>
                {city.city}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden aspect-[5/4] overflow-hidden bg-paper-2 lg:block">
        <Image
          key={current.slug}
          src={current.image}
          alt={current.alt}
          fill
          className="city-fade object-cover"
          sizes="50vw"
        />
      </div>
    </div>
  );
}
