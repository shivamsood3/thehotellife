import type { Metadata } from "next";
import { Fraunces, Inter, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import NavCompare from "@/components/NavCompare";
import { navMenu } from "@/lib/nav-menu";
import Footer from "@/components/Footer";
import PageAdvertising from "@/components/PageAdvertising";
import JsonLd, { organizationSchema, websiteSchema } from "@/components/JsonLd";
import PWALaunchScreen from "@/components/PWALaunchScreen";
import PWARegistration from "@/components/PWARegistration";



// Outfit is the only site typeface. Display lines pair Light with SemiBold,
// the same contrast that makes up the wordmark.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

// Partner creatives keep their own typography instead of inheriting The
// Hotel Life's Outfit wordmark face. These variables are scoped by utility
// classes in HouseBanners.tsx.
const adFraunces = Fraunces({
  variable: "--font-ad-display",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const adInter = Inter({
  variable: "--font-ad-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thehotellife.com";

/** "a" is a solid bar; "b" is clear over a photograph. Styles: globals.css. */
const NAV_VERSION: "a" | "b" = "b";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "The Hotel Life",
  title: {
    default: "The Hotel Life | Independent Luxury Hotel Reviews",
    template: "%s · The Hotel Life",
  },
  description:
    "An editorial guide to the world's most extraordinary hotels. Honest reviews, insider intelligence, and the stays worth crossing the planet for.",
  keywords: [
    "luxury hotels",
    "hotel reviews",
    "travel guide",
    "best hotels in the world",
    "boutique hotels",
    "where to stay",
  ],
  alternates: { canonical: "/" },
  // Stable, unhashed icon URLs. Google needs a favicon at a consistent URL
  // that is square and a multiple of 48px, so favicon.ico ships 48 and 96
  // alongside the small tab sizes.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "The Hotel Life",
    statusBarStyle: "default",
  },
  openGraph: {
    // No title or description here on purpose. openGraph is merged shallowly,
    // so anything set at the root is inherited wholesale by every page that
    // does not declare its own openGraph - which gave /hotels, /about, /guides
    // and the rest the homepage's og:title and og:description. Leaving them out
    // lets each page's own title and description resolve into the OG tags.
    type: "website",
    siteName: "The Hotel Life",
    url: SITE_URL,
    locale: "en_GB",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "The Hotel Life — independent luxury hotel reviews",
      },
    ],
  },
  twitter: {
    // Likewise: card only, so twitter:title and twitter:description follow the page.
    card: "summary_large_image",
  },
  // Let Google show full-length previews and large image thumbnails.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  authors: [{ name: "The Hotel Life" }],
  creator: "The Hotel Life",
  publisher: "The Hotel Life",
};

export const viewport = {
  themeColor: "#4A1D34",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-nav={NAV_VERSION}
      className={`${outfit.variable} ${adFraunces.variable} ${adInter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <PWARegistration />
        <PWALaunchScreen />
        <Header menu={navMenu} />
        <PageAdvertising>{children}</PageAdvertising>
        <Footer />
        {process.env.VERCEL_ENV !== "production" && <NavCompare initial={NAV_VERSION} />}
        <Analytics />
      </body>
    </html>
  );
}
