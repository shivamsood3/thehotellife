import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import HotelCard from "@/components/HotelCard";
import JsonLd, { authorProfileSchema, breadcrumbSchema } from "@/components/JsonLd";
import { authorProfiles } from "@/content/authors";
import { hotels } from "@/content/hotels";

const profile = authorProfiles["Zinnia Thapar"]!;

export const metadata: Metadata = {
  title: `${profile.name}, ${profile.role}`,
  description: profile.bio,
  alternates: { canonical: `/authors/${profile.slug}` },
  openGraph: {
    title: `${profile.name} · ${profile.role} at The Hotel Life`,
    description: profile.bio,
    type: "profile",
    url: `/authors/${profile.slug}`,
    images: [{
      url: profile.image!,
      width: 348,
      height: 348,
      alt: profile.imageAlt!,
    }],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} · ${profile.role} at The Hotel Life`,
    description: profile.bio,
    images: [profile.image!],
  },
};

export default function ZinniaThaparProfile() {
  const reviews = hotels.filter((hotel) => hotel.author === profile.name);

  return (
    <article className="pb-8">
      <JsonLd data={authorProfileSchema(profile)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: profile.name, path: `/authors/${profile.slug}` },
        ])}
      />

      <header className="mx-auto mt-12 max-w-3xl text-center">
        <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-paper-2 sm:h-36 sm:w-36">
          <Image
            src={profile.image!}
            alt={profile.imageAlt!}
            fill
            preload
            className="object-cover"
            sizes="144px"
          />
        </div>
        <h1 className="font-display mt-7 text-5xl font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          {profile.role}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {profile.bio}
        </p>
        <a
          href={profile.sameAs![0]}
          target="_blank"
          rel="me noopener noreferrer"
          className="mt-6 inline-block text-sm font-semibold text-brass-deep hover:underline"
        >
          View LinkedIn profile ↗
        </a>
      </header>

      <section className="mt-20">
        <div>
          <SectionHeading light="Reviews by" bold="Zinnia Thapar" />
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            {reviews.length} personally written hotel reviews currently carry Zinnia&apos;s byline.
          </p>
        </div>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((hotel) => <HotelCard key={hotel.slug} hotel={hotel} />)}
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link href="/about" className="text-sm font-semibold text-brass-deep hover:underline">
          Meet the editorial team →
        </Link>
      </div>
    </article>
  );
}
