import Image from "next/image";
import Link from "next/link";

/** A place as a photograph with its name centred on it. */
export default function PhotoTile({
  href,
  image,
  alt,
  title,
  titlePrefix,
  note,
  className = "aspect-[4/5]",
  large = false,
  heading: Heading = "h2",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: {
  href: string;
  image: string;
  alt: string;
  title: string;
  /** Read by screen readers and search engines, e.g. "10 best hotels in". */
  titlePrefix?: string;
  note?: string;
  className?: string;
  large?: boolean;
  heading?: "h2" | "h3";
  sizes?: string;
}) {
  return (
    <Link href={href} className={`photo-tile card-zoom group relative flex items-center justify-center overflow-hidden bg-[#6a605d] text-center text-white ${className}`}>
      <Image src={image} alt={alt} fill className="object-cover" sizes={sizes} />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.4),transparent_78%)] transition-colors duration-500 group-hover:bg-black/10"
      />
      <span className="relative block px-3">
        <Heading className={`font-display font-semibold leading-none tracking-[-0.03em] ${large ? "text-4xl sm:text-6xl" : "text-2xl sm:text-4xl"}`}>
          {titlePrefix && <span className="sr-only">{titlePrefix} </span>}
          {title}
        </Heading>
        {note && <span className={`mx-auto mt-2 block max-w-lg text-balance ${large ? "text-base sm:mt-4 sm:text-lg" : "text-sm"}`}>{note}</span>}
      </span>
    </Link>
  );
}
