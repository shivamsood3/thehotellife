"use client";

/**
 * Photo addresses for next/image, without Vercel's metered resizing service.
 * When that service's monthly limit ran out, every photo not already in its
 * cache failed with a 402. Our own photos are resized at build time by
 * scripts/resize-images.cjs, and Unsplash resizes its own.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", "75");
    return url.toString();
  }
  if (src.startsWith("/") && /\.(jpe?g|png|webp|avif)$/i.test(src)) {
    // The resized copies exist only after a build.
    return process.env.NODE_ENV === "production" ? `/resized/${width}${src}.webp` : `${src}?w=${width}`;
  }
  return src;
}
