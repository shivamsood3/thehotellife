import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description: "The Hotel Life’s standards for stay evidence, research, commercial disclosure and corrections.",
  alternates: { canonical: "/editorial-standards" },
};

export default function EditorialStandards() {
  return <article className="pb-8">
    <PageHeader light="Editorial" bold="standards">
    <p>Readers need to know what a writer experienced, what was checked separately and what might have changed. These are the standards we use to review our coverage.</p>
    </PageHeader>
    <div className="prose-editorial mx-auto mt-12 max-w-2xl">
    <h2>Stay dates and publication dates</h2>
    <p>A publication date tells you when a story appeared, not when the writer stayed. The publisher confirms that stays covered by the archive span 2024–2026. Individual stay dates, room categories, costs and payment arrangements are not yet documented on every archive page. Their absence should not be read as a claim that the stay was recent or paid for independently.</p>
    <p>A documented stay account should identify the writer, dates, number of nights, room category and who paid. A visit without an overnight stay should be described as a visit. Research alone must not be presented as a personal stay. We do not assign stay dates, invent conversations or add experiential details to fill gaps.</p>
    <h2>Research and changing information</h2>
    <p>Hotel websites and official announcements support facts such as facilities, room categories and restoration plans. They do not establish how a writer slept or how staff handled a request. Source links allow readers to examine that distinction. A fact-check date applies to the details checked; it is not a guarantee of future availability.</p>
    <p>Rates need a currency, date and explanation of inclusions. A starting price is not a live quote. When a closure is confirmed, booking prompts should be paused and the page should explain its status.</p>
    <h2>Hosted stays, gifts and commercial interests</h2>
    <p>Hosted stays, press rates and material gifts must be identified on the relevant article. Affiliate links are labelled separately: a commission on a booking is different from support for a reporting trip. Advertisements must be visibly labelled and kept separate from editorial recommendations.</p>
    <p>The Hotel Life is published by Hacoco Capital. Publisher or writer relationships that could affect a reader’s assessment of a recommendation must be disclosed on that article. A commercial relationship is not evidence for an editorial verdict.</p>
    <h2>Corrections</h2>
    <p>Send the page URL, the disputed detail and any supporting source through our <Link href="/contact">contact page</Link>. Substantive factual corrections should explain what changed. We do not change a historical stay date to make an article look new.</p>
    <p>Our <Link href="/how-we-review">review criteria</Link> explain the six areas behind a verdict. Where no numerical score is published, one should not be inferred.</p>
    </div>
  </article>;
}
