import Image from "next/image";

const TONES = {
  plum: "bg-ink text-paper",
  sky: "bg-sky text-ink",
  apricot: "bg-apricot text-ink",
  rose: "bg-rose text-ink",
} as const;

/**
 * Opening of every detail page: words on a solid brand colour, photograph
 * beside them at full strength. Type never sits on the picture, so no page
 * needs a dark overlay. Each section owns a tone: reviews plum, guides sky,
 * The Edit apricot, shortlists and regions rose.
 *
 * `contained` keeps the hero inside its column on templates that carry a
 * sponsor rail beside the article.
 */
export default function SplitHero({
  tone,
  image,
  alt,
  objectPosition,
  contained = false,
  children,
}: {
  tone: keyof typeof TONES;
  image: string;
  alt: string;
  objectPosition?: string;
  contained?: boolean;
  children: React.ReactNode;
}) {
  return (
    <header
      className={`grid lg:grid-cols-2 ${TONES[tone]} ${
        contained
          ? "-mx-4 sm:-mx-6 lg:mx-0 lg:mt-6 lg:min-h-[32rem]"
          : "bleed lg:min-h-[min(48rem,calc(100svh-4.5rem))]"
      }`}
    >
      <div
        className={`flex flex-col justify-end px-4 py-8 sm:px-6 sm:py-12 ${
          contained
            ? "lg:p-10"
            : "lg:py-14 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
        }`}
      >
        {children}
      </div>
      <div className="relative order-first aspect-[4/3] bg-paper-2 sm:aspect-[16/9] lg:order-none lg:aspect-auto">
        <Image
          src={image}
          alt={alt}
          fill
          preload
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </header>
  );
}
