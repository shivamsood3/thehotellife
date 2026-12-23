import Image from "next/image";

/**
 * Opening of the inner pages, in the manner of the homepage: the photograph
 * runs edge to edge and the words sit centred on it. The shade is neutral,
 * never a brand colour, and is only there to keep white text readable.
 *
 * `framed` is for photographs too small to fill a screen: the words move to
 * the page above and the picture is shown at a size it can carry.
 */
export default function PhotoHero({
  image,
  alt,
  objectPosition,
  size = "tall",
  framed = false,
  underNav = true,
  children,
}: {
  image: string;
  alt: string;
  objectPosition?: string;
  size?: "tall" | "short";
  framed?: boolean;
  /** False when something sits between the nav bar and this photograph. */
  underNav?: boolean;
  children: React.ReactNode;
}) {
  const style = objectPosition ? { objectPosition } : undefined;

  if (framed) {
    return (
      <header className="pt-12 text-center lg:pt-16">
        <div className="mx-auto max-w-4xl">{children}</div>
        <div className="relative mx-auto mt-10 aspect-[3/2] max-w-3xl overflow-hidden bg-paper-2">
          <Image src={image} alt={alt} fill preload className="object-cover" style={style} sizes="(max-width: 768px) 100vw, 768px" />
        </div>
      </header>
    );
  }

  return (
    <header
      data-nav-hero={underNav ? "" : undefined}
      className={`bleed relative flex items-center justify-center overflow-hidden bg-[#6a605d] text-white ${underNav ? "pt-(--nav-over)" : ""} ${
        size === "tall"
          ? "min-h-[min(38rem,calc(100svh-var(--nav-height)+var(--nav-over)))] lg:min-h-[min(50rem,calc(100svh-var(--nav-height)+var(--nav-over)))]"
          : "min-h-[calc(26rem+var(--nav-over))] lg:min-h-[calc(32rem+var(--nav-over))]"
      }`}
    >
      <Image src={image} alt={alt} fill preload className="object-cover" style={style} sizes="100vw" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.42),transparent_75%)]"
      />
      <div className="relative w-full max-w-5xl px-5 py-14 text-center">{children}</div>
    </header>
  );
}
