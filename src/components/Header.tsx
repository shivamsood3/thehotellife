"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HangerMark, Wordmark } from "@/components/Logo";
import type { NavMenu } from "@/lib/nav-menu";
import { PartnerLeaderboard } from "./Ads";

type PanelId = "hotels" | "destinations";

const NAV: { label: string; href: string; panel?: PanelId; also?: string[] }[] = [
  { label: "Hotels", href: "/hotels", panel: "hotels" },
  { label: "Destinations", href: "/destinations", panel: "destinations", also: ["/best-hotels"] },
  { label: "Guides", href: "/guides" },
  { label: "The Edit", href: "/the-edit" },
  { label: "About", href: "/about", also: ["/authors", "/how-we-review", "/editorial-standards"] },
];

const within = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function SearchIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" aria-label="The Hotel Life, home" className="flex items-center gap-2.5 justify-self-start" onClick={onClick}>
      <HangerMark height={28} markColor="currentColor" className="shrink-0 sm:hidden" />
      <HangerMark height={38} markColor="currentColor" className="hidden shrink-0 sm:block" />
      <span className="sm:hidden"><Wordmark size={17} /></span>
      <span className="hidden sm:inline"><Wordmark size={26} /></span>
    </Link>
  );
}

const textLink = "underline-offset-4 hover:underline hover:decoration-1";

function HotelsPanel({ menu, close }: { menu: NavMenu; close: () => void }) {
  return (
    <div className="grid grid-cols-[14rem_1fr] gap-14">
      <div>
        <p className="text-sm text-ink-soft">By region</p>
        <ul className="font-display mt-3 space-y-2 text-xl">
          {menu.regions.map((item) => (
            <li key={item.slug}>
              <Link href={`/hotels?region=${encodeURIComponent(item.region)}`} onClick={close} className={textLink}>
                {item.name} <span className="text-sm font-normal tracking-normal text-ink-soft">{item.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/hotels" onClick={close} className="mt-7 inline-block border-b border-ink pb-0.5 text-sm font-semibold hover:text-brass-deep">
          All {menu.hotelCount} reviews
        </Link>
      </div>
      <ul className="grid grid-cols-5 gap-6">
        {menu.collections.map((item) => (
          <li key={item.id}>
            <Link href={`/the-edit#${item.id}`} onClick={close} className="group block">
              <div className="hanger-swing">
                <div className="hanger relative bg-paper-2">
                  <Image src={item.image} alt="" fill className="object-cover" sizes="160px" />
                </div>
              </div>
              <span className="font-display mt-3 block text-base font-semibold leading-tight group-hover:text-brass-deep">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DestinationsPanel({ menu, close }: { menu: NavMenu; close: () => void }) {
  return (
    <div className="grid grid-cols-[14rem_1fr] gap-14">
      <div>
        <p className="text-sm text-ink-soft">Regions</p>
        <ul className="font-display mt-3 space-y-2 text-xl">
          {menu.regions.map((item) => (
            <li key={item.slug}>
              <Link href={`/destinations/${item.slug}`} onClick={close} className={textLink}>{item.name}</Link>
            </li>
          ))}
        </ul>
        <Link href="/destinations" onClick={close} className="mt-7 inline-block border-b border-ink pb-0.5 text-sm font-semibold hover:text-brass-deep">
          All destinations
        </Link>
      </div>
      <div>
        <p className="text-sm text-ink-soft">The ten best hotels in</p>
        <ul className="mt-4 grid grid-cols-6 gap-4">
          {menu.leadCities.map((city) => (
            <li key={city.slug}>
              <Link href={`/best-hotels/${city.slug}`} onClick={close} className="card-zoom group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                  <Image src={city.image} alt="" fill className="object-cover" sizes="160px" />
                </div>
                <span className="font-display mt-2.5 block text-base font-semibold leading-tight group-hover:text-brass-deep">{city.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {menu.moreCities.map((city) => (
            <li key={city.slug}>
              <Link href={`/best-hotels/${city.slug}`} onClick={close} className={textLink}>{city.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header({ menu }: { menu: NavMenu }) {
  const pathname = usePathname();
  const [panel, setPanel] = useState<{ id: PanelId; path: string } | null>(null);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A panel belongs to the page it was opened on, so Back closes it too.
  const openPanel = panel?.path === pathname ? panel.id : null;

  useEffect(() => {
    const capturePrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const installed = () => {
      setInstallPrompt(null);
      setShowInstallHelp(false);
    };
    window.addEventListener("beforeinstallprompt", capturePrompt);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener("beforeinstallprompt", capturePrompt);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  // Step aside on the way down, return on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setAtTop(y < 8);
      if (Math.abs(y - last) < 6) return;
      const focused = header.current?.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");
      setHidden(y > last && y > 160 && !focused);
      if (y > 160) setPanel(null);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sticky columns and filter bars sit below the nav while it is on screen.
  useEffect(() => {
    document.documentElement.style.setProperty("--nav-offset", hidden ? "0px" : "var(--nav-height)");
  }, [hidden]);

  useEffect(() => {
    if (!openPanel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      header.current?.querySelector<HTMLElement>(`[aria-controls="nav-${openPanel}"]`)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [openPanel]);

  const hover = (event: React.PointerEvent, id: PanelId | null) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setPanel(id ? { id, path: pathname } : null), id ? 120 : 220);
  };
  const closePanel = () => {
    clearTimeout(hoverTimer.current);
    setPanel(null);
  };
  const closeMenu = () => dialog.current?.close();

  const installApp = async () => {
    if (!installPrompt) {
      setShowInstallHelp(true);
      return;
    }
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  // During AdSense approval, leaderboards appear only on the five substantial
  // editorial index pages. The homepage, articles and utility pages stay clean.
  const partner = pathname === "/guides" || pathname === "/the-edit"
    ? "ai-wise"
    : pathname === "/hotels" || pathname === "/destinations" || pathname === "/best-hotels"
      ? "antialias"
      : null;

  const current = (item: (typeof NAV)[number]) =>
    pathname === item.href ? "page" as const : [item.href, ...(item.also ?? [])].some((base) => within(pathname, base)) ? "true" as const : undefined;

  return (
    <>
      {partner && <PartnerLeaderboard brand={partner} />}

      <header
        ref={header}
        data-top={atTop || undefined}
        data-open={openPanel ? "" : undefined}
        className={`site-nav sticky top-0 z-50 transition-transform duration-300 motion-reduce:transition-none ${hidden ? "-translate-y-full" : ""}`}
        onPointerLeave={(event) => hover(event, null)}
        onFocus={() => setHidden(false)}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closePanel();
        }}
      >
        <div className="site-nav-bar">
          <div className="mx-auto grid h-(--nav-height) max-w-[1400px] grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
            <Brand onClick={closePanel} />

            <nav aria-label="Main" className="hidden h-full items-center gap-8 lg:flex">
              {NAV.map((item) => {
                const { panel: id } = item;
                return (
                  <div key={item.href} className="flex h-full items-center" onPointerEnter={(event) => hover(event, id ?? null)}>
                    <Link href={item.href} aria-current={current(item)} onClick={closePanel} className="nav-link text-[0.95rem] font-medium">
                      {item.label}
                    </Link>
                    {id && (
                      <button
                        type="button"
                        aria-label={`${item.label} menu`}
                        aria-expanded={openPanel === id}
                        aria-controls={`nav-${id}`}
                        onClick={() => {
                          clearTimeout(hoverTimer.current);
                          setPanel(openPanel === id ? null : { id, path: pathname });
                        }}
                        className="-mr-2 flex h-8 w-7 items-center justify-center"
                      >
                        <svg width="10" height="7" viewBox="0 0 12 8" fill="none" aria-hidden="true" className={`transition-transform ${openPanel === id ? "rotate-180" : ""}`}>
                          <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-1 justify-self-end sm:gap-3">
              <Link href="/search" aria-label="Search" onClick={closePanel} className="flex h-11 w-11 items-center justify-center">
                <SearchIcon />
              </Link>
              <Link href="/newsletter" onClick={closePanel} className="nav-subscribe hidden rounded-full border px-5 py-2 text-sm font-semibold transition-colors sm:inline-block">
                Subscribe
              </Link>
              <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden">
                <svg width="24" height="16" viewBox="0 0 24 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M1 2h22M1 14h22" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {(["hotels", "destinations"] as const).map((id) => (
          <div key={id} id={`nav-${id}`} hidden={openPanel !== id} className="nav-panel absolute inset-x-0 top-full max-h-[calc(100svh-var(--nav-height))] overflow-y-auto border-b border-line bg-paper text-ink">
            {openPanel === id && (
              <div className="mx-auto max-w-[1400px] px-10 pt-8 pb-10">
                {id === "hotels" ? <HotelsPanel menu={menu} close={closePanel} /> : <DestinationsPanel menu={menu} close={closePanel} />}
              </div>
            )}
          </div>
        ))}
      </header>

      {/* Phone and tablet menu. A native dialog keeps focus inside and closes on Escape. */}
      <dialog ref={dialog} aria-label="Menu" className="nav-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-paper text-ink lg:hidden">
        <div className="flex h-(--nav-height) items-center justify-between px-4 sm:px-6">
          <Brand onClick={closeMenu} />
          <button type="button" aria-label="Close menu" onClick={closeMenu} className="-mr-2.5 flex h-11 w-11 items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="m2 2 16 16M18 2 2 18" />
            </svg>
          </button>
        </div>
        <div className="px-4 pt-2 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-6">
          <form action="/search" role="search" className="flex items-center rounded-full border border-line bg-white pr-1.5 pl-5">
            <input type="search" name="q" required aria-label="Search by hotel, city or country" placeholder="City or hotel" className="h-13 min-w-0 flex-1 bg-transparent text-base placeholder:text-ink-muted focus:outline-none" />
            <button type="submit" aria-label="Search" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-ink">
              <SearchIcon size={18} />
            </button>
          </form>

          <nav aria-label="Main" className="mt-6">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(item)}
                onClick={closeMenu}
                className="font-display flex items-baseline justify-between py-1.5 text-[2.1rem] leading-tight font-light aria-[current]:font-semibold"
              >
                {item.label}
                {item.panel === "hotels" && <span className="text-base font-normal tracking-normal text-ink-soft">{menu.hotelCount} reviews</span>}
              </Link>
            ))}
          </nav>

          <p className="mt-7 text-sm text-ink-soft">The ten best hotels in</p>
          <ul className="-mx-4 mt-3 flex gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
            {menu.leadCities.map((city) => (
              <li key={city.slug} className="w-28 shrink-0">
                <Link href={`/best-hotels/${city.slug}`} onClick={closeMenu} className="block">
                  <div className="relative aspect-square overflow-hidden bg-paper-2">
                    <Image src={city.image} alt="" fill className="object-cover" sizes="112px" />
                  </div>
                  <span className="font-display mt-2 block text-base font-semibold leading-tight">{city.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center justify-between gap-4">
            <Link href="/newsletter" onClick={closeMenu} className="rounded-full border border-ink px-7 py-3 text-sm font-semibold">
              Subscribe
            </Link>
            <button type="button" onClick={installApp} className="pwa-install-control py-3 text-sm underline underline-offset-4">
              Install the app
            </button>
          </div>
          {showInstallHelp && (
            <p role="status" className="pwa-install-control mt-3 text-sm leading-relaxed text-ink-soft">
              On iPhone, tap Share, then Add to Home Screen. On Android,
              open the browser menu and choose Install app or Add to Home screen.
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
