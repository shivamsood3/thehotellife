import type { Metadata } from "next";
import PhotoHero from "@/components/PhotoHero";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import Link from "next/link";
import { authorAnchor, authorProfiles, type HotelEditorialAuthor } from "@/content/authors";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "The Hotel Life is an independent editorial guide to the world's most extraordinary hotels, with named writers and a public scoring methodology.",
};

const values = [
  {
    title: "Independence is the rule",
    body: "Commercial relationships do not buy favourable coverage. Hosted stays and material support are disclosed when they apply, and affiliate links never influence a score.",
  },
  {
    title: "We tell the truth",
    body: "If a famous hotel is coasting on its reputation, we say so. Our loyalty is to the reader deciding where to spend a small fortune, never to the hotel.",
  },
  {
    title: "We go deep, not wide",
    body: "We'd rather publish one review we'd stake a name on than ten anonymous summaries. Every story has a named editorial owner and is considered against the same six questions about the stay.",
  },
];

const contributors: HotelEditorialAuthor[] = ["Zinnia Thapar", "Shivam Sood", "Akash G"];

export default function About() {
  return (
    <div className="pb-8">
      <PhotoHero image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80" alt="Loungers around a hotel pool at dusk, beside a wooden house with a steep shingled roof">
        <h1 className="font-display text-5xl leading-[0.96] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
          <span className="block font-light">We stay so you</span>
          <span className="block font-semibold">don&apos;t have to guess.</span>
        </h1>
      </PhotoHero>

      {/* Intro */}
      <div className="mx-auto mt-12 max-w-2xl">
        <div className="prose-editorial">
          <p>
            The Hotel Life is published by Hacoco Capital. Our writers make the editorial
            calls; commercial partnerships do not determine what we recommend.
          </p>
          <p>
            The Hotel Life began with a simple frustration: that so much of what&apos;s
            written about luxury hotels reads like it was dictated by the hotel&apos;s own
            marketing department. Glowing, interchangeable, and utterly useless to anyone
            about to spend a month&apos;s rent on a single night&apos;s stay.
          </p>
          <p>
            So we set out to build the opposite: an independent guide to the world&apos;s
            most extraordinary hotels, written the way we&apos;d actually brief a friend.
            Which room to book and which to avoid. Whether the famous view lives up to the
            photographs. When a grand old name is worth it, and when you&apos;re just paying
            for the lobby.
          </p>
          <p>
            We cover the icons and the unknowns alike, from the grande dames of Europe to a
            manor in Nairobi where the giraffes join you for breakfast. What connects them
            is simple: they&apos;re the stays worth crossing a continent for, and we&apos;ll
            always tell you honestly when they&apos;re not.
          </p>
        </div>
      </div>

      {/* Values */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading light="What we" bold="stand for" />
        <div className="mt-8 grid gap-10 border-t border-line pt-8 sm:grid-cols-3 lg:gap-16">
          {values.map((v) => (
            <div key={v.title}>
              <h3 className="font-display text-2xl leading-tight font-semibold text-ink">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contributors */}
      <section className="mt-20 lg:mt-28">
        <SectionHeading light="Meet" bold="the writers" />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          These are the named writers responsible for reviews, destination guides and
          The Edit. Zinnia Thapar, Shivam Sood and Akash G have published work on the site.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {contributors.map((name) => {
            const profile = authorProfiles[name];
            return (
              <li id={authorAnchor(name)} key={name} className="flex scroll-mt-8 items-center gap-5 py-6">
                {profile?.image && (
                  <Image src={profile.image} alt={profile.imageAlt ?? name} width={72} height={72} className="h-18 w-18 rounded-full object-cover" />
                )}
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{name}</h3>
                  <p className="mt-1 text-ink-soft">{profile?.role ?? "Reviews, guides and editorial features"}</p>
                </div>
                {profile && (
                  <Link href={`/authors/${profile.slug}`} className="ml-auto shrink-0 font-semibold text-ink underline underline-offset-4 hover:text-brass-deep">
                    Read profile
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-16 max-w-2xl text-center">
        <h2 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
          Want to know exactly how we score a hotel?
        </h2>
        <p className="mt-4 text-base text-ink-soft">
          Our review methodology is public, detailed, and the same for a $200 room as a
          $3,000 suite.
        </p>
        <Link
          href="/how-we-review"
          className="mt-6 inline-block rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          How we review
        </Link>
      </section>
    </div>
  );
}
