import Link from "next/link";
import { unstable_cache } from "next/cache";
import { and, desc, eq, gte, isNull, or } from "drizzle-orm";
import { db } from "@/db";
import { articles, events, announcements } from "@/db/schema";
import { formatDate } from "@/lib/utils";
import EventCardsWithModal from "@/components/EventCardsWithModal";
import HeroSlideshow from "@/components/HeroSlideshow";
import SaintHero from "@/components/SaintHero";
import AnnouncementModal from "@/components/AnnouncementModal";
import LodateLogo from "@/components/lodate/LodateLogo";
import { sizedImage } from "@/lib/image-url";

// La pagina resta dinamica (legge ?avviso e ?evento), ma i dati sono in cache per un minuto:
// non si interroga il database a ogni visita. Le azioni dell'admin chiamano revalidatePath("/"),
// che svuota anche questa cache, quindi le modifiche si vedono subito.
const CACHE_SECONDS = 60;

const getLatestArticles = unstable_cache(
  () =>
    db.query.articles.findMany({
      columns: { id: true, slug: true, title: true, excerpt: true, coverImageUrl: true, coverImageFocus: true, publishedAt: true },
      where: eq(articles.published, true),
      orderBy: [desc(articles.publishedAt)],
      limit: 3,
    }),
  ["home-articles"],
  { revalidate: CACHE_SECONDS },
);

const getUpcomingEvents = unstable_cache(
  () => {
    const now = new Date().toISOString();
    return db.query.events.findMany({
      // gli eventi di più giorni restano finché non finiscono
      where: or(gte(events.endsAt, now), and(isNull(events.endsAt), gte(events.startsAt, now))),
      orderBy: [events.startsAt],
      limit: 4,
    });
  },
  ["home-events"],
  { revalidate: CACHE_SECONDS },
);

const getAnnouncements = unstable_cache(
  () => db.query.announcements.findMany({ orderBy: [desc(announcements.createdAt)] }),
  ["home-announcements"],
  { revalidate: CACHE_SECONDS },
);

/** Una sezione che non si carica (es. timeout del database) non deve far cadere tutta la pagina. */
function settled<T>(result: PromiseSettledResult<T[]>, label: string): T[] {
  if (result.status === "fulfilled") return result.value;
  console.error(`Homepage: impossibile caricare ${label}`, result.reason);
  return [];
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ avviso?: string; evento?: string }>;
}) {
  const { avviso, evento } = await searchParams;
  const [articlesRes, eventsRes, announcementsRes] = await Promise.allSettled([
    getLatestArticles(),
    getUpcomingEvents(),
    getAnnouncements(),
  ]);
  const latestArticles = settled(articlesRes, "le ultime notizie");
  const upcomingEvents = settled(eventsRes, "gli eventi");
  const activeAnnouncements = settled(announcementsRes, "gli avvisi");

  // Link delle notifiche (/?evento=ID): l'evento può non essere tra i primi 4 in programma
  // o essere già iniziato. In quel caso si legge a parte e si apre comunque la scheda.
  const openId = Number(evento) || undefined;
  let extraEvent: (typeof upcomingEvents)[number] | null = null;
  if (openId && Number.isSafeInteger(openId) && !upcomingEvents.some((e) => e.id === openId)) {
    extraEvent = (await db.query.events.findFirst({ where: eq(events.id, openId) }).catch(() => undefined)) ?? null;
  }

  const highlightedAnnouncement = avviso
    ? (activeAnnouncements.find((a) => a.id === Number(avviso)) ?? null)
    : null;

  return (
    <>
      <SaintHero />
      <HeroSlideshow />
      {highlightedAnnouncement && <AnnouncementModal announcement={highlightedAnnouncement} />}

      {/* Prossimi eventi */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="kicker">Calendario</span>
              <h2 style={{ marginTop: 14 }}>Prossimi appuntamenti</h2>
            </div>
            <Link href="/calendario" className="btn--link">
              Calendario →
            </Link>
          </div>

          {upcomingEvents.length === 0 && (
            <p className="muted">
              {eventsRes.status === "rejected"
                ? "Gli eventi non sono disponibili in questo momento: riprova tra poco."
                : "Nessun evento in programma al momento."}
            </p>
          )}
          {(upcomingEvents.length > 0 || extraEvent) && (
            <EventCardsWithModal events={upcomingEvents} openId={openId} extraEvent={extraEvent} />
          )}
        </div>
      </section>

      {/* Ultime news */}
      <section style={{ background: "var(--bg-soft)" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="kicker">Bacheca</span>
              <h2 style={{ marginTop: 14 }}>Ultime dalla comunità</h2>
            </div>
            <Link href="/news" className="btn--link">
              Tutte le news →
            </Link>
          </div>

          {latestArticles.length === 0 ? (
            <p className="muted">Nessuna notizia pubblicata al momento.</p>
          ) : (
            <div className="news-grid">
              {latestArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.slug}`}
                  className="card"
                  style={{
                    background: "var(--bg)",
                    padding: 0,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {article.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sizedImage(article.coverImageUrl, 800)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{
                        aspectRatio: "16/10",
                        width: "100%",
                        objectFit: "cover",
                        borderBottom: "1px solid var(--rule)",
                      }}
                    />
                  ) : (
                    <div
                      className="ph ph--landscape"
                      style={{ borderRadius: 0, border: 0, borderBottom: "1px solid var(--rule)" }}
                    >
                      <span className="ph__label">foto</span>
                    </div>
                  )}
                  <div
                    style={{
                      padding: 24,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        alignItems: "center",
                        fontSize: 12,
                        color: "var(--ink-mute)",
                      }}
                    >
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <h3 style={{ fontSize: 20 }}>{article.title}</h3>
                    {article.excerpt && (
                      <p style={{ fontSize: 14, marginBottom: 0 }}>
                        {article.excerpt}
                      </p>
                    )}
                    <span
                      className="btn--link"
                      style={{ marginTop: "auto", paddingTop: 8 }}
                    >
                      Leggi →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Avvisi importanti */}
      {activeAnnouncements.length > 0 && (
        <section className="avvisi-section">
          <div className="container">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <div>
                <span className="kicker">Comunicazioni</span>
                <h2 style={{ marginTop: 14 }}>Avvisi importanti</h2>
              </div>
            </div>
            <div className="avvisi-list">
              {activeAnnouncements.map((a) => (
                <div key={a.id} className="avvisi-item">
                  <div className="avvisi-item__bar" />
                  <div>
                    <h3 className="avvisi-item__title">{a.title}</h3>
                    <p className="avvisi-item__text">{a.text}</p>
                    <p className="avvisi-item__date">{formatDate(a.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Orari */}
      <section id="orari">
        <div className="container">
          <div className="sched-grid">
            <div>
              <span className="kicker">Visita</span>
              <h2 style={{ marginTop: 14 }}>Orari &amp; informazioni</h2>
              <p style={{ marginTop: 16, maxWidth: "40ch" }}>
                Ti aspettiamo per la celebrazione, per una sosta di silenzio o
                per conoscere la comunità. La messa delle 10:30 della domenica
                è dedicata alle famiglie e ai bambini del catechismo.
              </p>
              <Link href="/dove-siamo" className="btn btn--ghost" style={{ marginTop: 16 }}>
                Come arrivare
              </Link>
            </div>
            <div className="card sched-card">
              {[
                { day: "Feriali (lun – sab)", times: ["8:00", "18:30"] },
                { day: "Domenica e festività", times: ["8:30", "10:30", "12:00", "18:30"] },
                { day: "Confessioni", note: "Durante la messa domenicale o su accordo" },
                { day: "Rosario", when: "Ogni giorno", times: ["17:45"] },
                { day: "Adorazione eucaristica", when: "Martedì", times: ["8:30 – 18:30"] },
                { day: "Ufficio parrocchiale", when: "Feriali", times: ["17:00 – 18:30"] },
              ].map((row) => (
                <div key={row.day} className="sched-row">
                  <span className="sched-label">{row.day}</span>
                  <div className="sched-times">
                    {row.when && <span className="sched-when">{row.when}</span>}
                    {row.times?.map((time) => (
                      <span key={time} className="tag sched-tag">
                        {time}
                      </span>
                    ))}
                    {row.note && <span className="sched-note">{row.note}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Banner contatti */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="kicker" style={{ color: "var(--gold)" }}>
                Vieni a trovarci
              </span>
              <h2 style={{ color: "var(--band-ink)", marginTop: 14 }}>
                Orari{" "}
                <span style={{ color: "var(--gold)" }}>Ufficio Parrocchiale</span>
              </h2>
              <p
                className="lead"
                style={{
                  color: "color-mix(in oklab, var(--band-ink) 75%, transparent)",
                  marginTop: 16,
                  maxWidth: "50ch",
                }}
              >
                Per prenotare i sacramenti, chiedere un certificato o
                semplicemente fare due chiacchiere: l&apos;ufficio parrocchiale
                ti aspetta nei giorni feriali dalle 17:00 alle 18:30.
              </p>
              <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
                <Link
                  href="/contatti"
                  className="btn"
                  style={{
                    background: "var(--gold)",
                    borderColor: "var(--gold)",
                    color: "#0F1419",
                  }}
                >
                  Contattaci
                </Link>
                <Link
                  href="/dove-siamo"
                  className="btn btn--ghost"
                  style={{
                    background: "transparent",
                    color: "var(--band-ink)",
                    borderColor: "color-mix(in oklab, var(--band-ink) 25%, transparent)",
                  }}
                >
                  Dove siamo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lodate, lodate Iddio */}
      <section className="lodate-band" aria-labelledby="lodate-band-title">
        <div className="container lodate-band__inner">
          <LodateLogo className="lodate-band__logo" />
          <div className="lodate-band__body">
            <h2 id="lodate-band-title" className="lodate-band__title">
              Lodate, lodate Iddio
            </h2>
            <p className="lodate-band__text">
              Il repertorio dei canti della parrocchia per le celebrazioni: testi e accordi da leggere sul telefono,
              scalette per la Messa e letture del giorno, tutto in un unico luogo.
            </p>
            <Link href="/lodate" className="btn btn--primary">
              Apri i canti
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
