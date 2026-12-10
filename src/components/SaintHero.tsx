"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { serif } from "@/lib/fonts";
import { HERO_CHANGE_EVENT } from "@/lib/hero-bar";

/**
 * Immagine iniziale della homepage: Sant'Alfonso a tutto schermo, con il menù sopra.
 * Due livelli ricavati dal dipinto (public/hero): lo sfondo ricostruito e il santo scontornato.
 * Scorrendo, lo sfondo va più lento della pagina e il santo a un'altra velocità (effetto profondità);
 * su computer la figura segue appena il mouse e "respira" lentamente. Con "riduci movimento" è ferma.
 */
const WIDE = [1280, 1920, 2560, 3556];
const TALL = [700, 1050, 1406];
const srcSet = (name: string, widths: number[]) => widths.map((w) => `/hero/${name}-${w}.avif ${w}w`).join(", ");

// stessa regola per i due livelli: sorgente verticale sugli schermi stretti, così il santo resta sempre al centro
const TALL_MEDIA = "(max-aspect-ratio: 3/4)";
// l'immagine segue l'altezza dello schermo: la larghezza mostrata dipende dall'altezza
const TALL_SIZES = "58vh";
const WIDE_SIZES = "147vh";

function Layer({ name, alt, priority }: { name: "sfondo" | "santo"; alt: string; priority?: boolean }) {
  return (
    <picture>
      <source media={TALL_MEDIA} type="image/avif" srcSet={srcSet(`${name}-verticale`, TALL)} sizes={TALL_SIZES} />
      <img
        src={`/hero/${name}-largo-1920.avif`}
        srcSet={srcSet(`${name}-largo`, WIDE)}
        sizes={WIDE_SIZES}
        alt={alt}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

export default function SaintHero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // il menù (Header) ricalcola il suo aspetto ora che la foto c'è, e di nuovo quando sparisce
    window.dispatchEvent(new Event(HERO_CHANGE_EVENT));
    const announceGone = () => window.dispatchEvent(new Event(HERO_CHANGE_EVENT));

    // il menù sta sopra la foto: la sezione risale della sua altezza
    const header = document.querySelector(".site-header");
    const measure = () => {
      const bottom = header ? header.getBoundingClientRect().bottom + window.scrollY : 0;
      if (bottom > 0) el.style.setProperty("--site-top", `${Math.round(bottom)}px`);
    };
    measure();
    window.addEventListener("resize", measure);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        window.removeEventListener("resize", measure);
        queueMicrotask(announceGone);
      };
    }

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let raf = 0;
    let inView = true;
    let mx = 0, my = 0, tx = 0, ty = 0;

    const frame = () => {
      raf = 0;
      const h = el.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--mx", mx.toFixed(4));
      el.style.setProperty("--my", my.toFixed(4));
      // il mouse si "assesta" con un po' di ritardo: si continua finché non è arrivato
      if (inView && (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002)) raf = requestAnimationFrame(frame);
    };
    const schedule = () => {
      if (inView && !raf) raf = requestAnimationFrame(frame);
    };
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      el.classList.toggle("is-paused", !inView);
      schedule();
    });
    io.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
    schedule();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      // dopo lo smontaggio la foto non è più nella pagina
      queueMicrotask(announceGone);
    };
  }, []);

  return (
    <section ref={ref} className={`saint-hero ${serif.variable}`} aria-labelledby="saint-hero-title">
      <div className="saint-hero__layer saint-hero__bg" aria-hidden="true">
        <Layer name="sfondo" alt="" priority />
      </div>
      <div className="saint-hero__layer saint-hero__fig">
        <div className="saint-hero__breath">
          <Layer name="santo" alt="Sant'Alfonso Maria de' Liguori, dipinto" priority />
        </div>
      </div>
      <div className="saint-hero__shade" aria-hidden="true" />
      <div className="saint-hero__content">
        <p className="saint-hero__eyebrow">300° Anniversario</p>
        <h1 id="saint-hero-title" className="saint-hero__title">
          Ordinazione Sacerdotale
          <span>di Sant&apos;Alfonso Maria de&apos; Liguori</span>
        </h1>
        <p className="saint-hero__date">
          <span>1726</span>
          <span className="saint-hero__day">21 Dicembre</span>
          <span>2026</span>
        </p>
        <Link href="/parrocchia/santo-titolare#ordinazione" className="saint-hero__cta">
          Approfondisci
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
      <button
        type="button"
        className="saint-hero__down"
        aria-label="Scorri verso il basso"
        onClick={() => {
          const el = ref.current;
          if (!el) return;
          const top = el.getBoundingClientRect().bottom + window.scrollY - (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0);
          window.scrollTo({ top, behavior: "smooth" });
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </section>
  );
}
