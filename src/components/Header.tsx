"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import AccountLink from "@/components/AccountLink";
import NotificationCenter from "@/components/NotificationCenter";

const parrocchiaItems = [
  { href: "/parrocchia/storia", label: "Storia della comunità" },
  { href: "/parrocchia/gruppi-parrocchiali", label: "Gruppi parrocchiali" },
  { href: "/parrocchia/servizi-parrocchiali", label: "Servizi parrocchiali" },
  { href: "/parrocchia/santo-titolare", label: "Santo titolare" },
  { href: "/parrocchia/visite-pontefici", label: "Visite pontefici" },
];

const menuItems = [
  { href: "/news", label: "News" },
  { href: "/risorse", label: "Risorse" },
  { href: "/lodate", label: "Lodate Iddio" },
];

const topbarItems = [
  { href: "/dove-siamo", label: "Dove siamo" },
  { href: "/contatti", label: "Contatti" },
];

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

/** Tema attuale: l'attributo data-theme di <html>, impostato dallo script del layout e dal pulsante. */
function subscribeTheme(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}

/** true quando si è scesi oltre l'immagine iniziale della homepage. */
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}
function readPastHero(): boolean {
  return window.scrollY > window.innerHeight - 180;
}

function readTheme(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as const);
  // in homepage il menù è trasparente sopra la foto di Sant'Alfonso, finché non la si supera
  const pastHero = useSyncExternalStore(subscribeScroll, readPastHero, () => false);
  const overHero = pathname === "/" && !pastHero;
  const dropdownRef = useRef<HTMLDivElement>(null);

  // cambio di pagina: il menù a tendina si chiude
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setDropdownOpen(false);
  }

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("sa-theme", next);
    } catch {
      /* archiviazione bloccata: il tema vale solo per questa visita */
    }
  };

  const inParrocchia = pathname.startsWith("/parrocchia");

  return (
    <>
    <div className={`topbar${overHero ? " is-over-hero" : ""}`}>
      <div className="container">
        <nav className="topbar__nav">
          {topbarItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
    <header className={`site-header${overHero ? " is-over-hero" : ""}`}>
      <div className="container">
        <div className="site-header__bar">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={theme === "dark" || overHero ? "/logo-dark.avif" : "/logo-light.avif"}
              alt="Sant'Alfonso"
              width={661}
              height={132}
              className="brand__logo"
            />
          </Link>

          <nav className="nav">
            <Link href="/" className={pathname === "/" ? "active" : ""}>
              Home
            </Link>
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button
                className={`nav-item ${inParrocchia ? "active" : ""}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                La nostra parrocchia
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="nav-dropdown">
                  {parrocchiaItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={pathname === item.href ? "active" : ""}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname.startsWith(item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="icon-btn"
              aria-label="Cambia tema"
              title="Cambia tema"
              onClick={toggleTheme}
            >
              <ThemeIcon dark={theme === "dark"} />
            </button>
            <NotificationCenter />
            <AccountLink />
          </div>
        </div>
      </div>

    </header>
    </>
  );
}
