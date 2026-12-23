import type { Metadata } from "next";
import PhotoHero from "@/components/PhotoHero";
import NewsletterForm from "@/components/NewsletterForm";

const newsletterLive = process.env.NEWSLETTER_ENABLED === "true";

export const metadata: Metadata = {
  alternates: { canonical: "/newsletter" },
  title: newsletterLive ? "The Concierge · Our Monthly Newsletter" : "The Concierge · Join the List",
  description:
    newsletterLive
      ? "A monthly edit of remarkable hotels, guides and travel stories. Join The Concierge from The Hotel Life."
      : "Join the list for The Concierge, a forthcoming monthly edit from The Hotel Life.",
};

const perks = [
  {
    title: "One hotel, done properly",
    body: "Each issue brings a considered hotel review: the room to book, the catch to know, the reason to go.",
  },
  {
    title: "The insider's list",
    body: "Openings worth caring about, rates worth pouncing on, and the occasional address we've kept quiet until now.",
  },
  {
    title: "No noise, ever",
    body: "One email a month when we have new stories worth sharing. No daily blasts, no filler. Unsubscribe at any time.",
  },
];

export default function Newsletter() {
  return (
    <div className="pb-8">
      <PhotoHero image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=80" alt="A resort pool among palm trees">
        <p className="text-lg">The Concierge</p>
        <h1 className="font-display mt-3 text-5xl leading-[0.96] font-semibold tracking-[-0.035em] sm:text-7xl">
          {newsletterLive ? "The best of The Hotel Life, once a month." : "The Concierge is coming soon."}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          {newsletterLive
            ? "Join discerning travellers who trust The Hotel Life to find the stays worth the airfare. Free, monthly, and worth opening."
            : "Join the list for our forthcoming monthly edit of remarkable hotels, guides and travel stories. We\u2019ll write when the first issue is ready."}
        </p>
        <NewsletterForm source="newsletter-hero" className="mx-auto mt-8 max-w-md text-left" />
        <p className="mt-4 text-sm">No spam. Unsubscribe anytime.</p>
      </PhotoHero>

      <section className="mt-16">
        <div className="grid gap-10 sm:grid-cols-3 lg:gap-16">
          {perks.map((p) => (
            <div key={p.title}>
              <h2 className="font-display text-2xl leading-tight font-semibold text-ink">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
