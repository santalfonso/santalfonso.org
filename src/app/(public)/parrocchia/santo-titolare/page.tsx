import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { sizedImage } from "@/lib/image-url";
import BookGrid from "@/components/BookGrid";
import { LIBRI_SANT_ALFONSO as libri } from "@/lib/libri";
import { serif } from "@/lib/fonts";
import ParishEpigraph from "@/components/parrocchia/ParishEpigraph";
import "@/app/parrocchia.css";

/** Le tappe principali della vita di Sant'Alfonso. */
const TAPPE: { anno: string; testo: string; evidenza?: boolean }[] = [
  { anno: "1696", testo: "27 settembre: nasce a Marianella, alle porte di Napoli" },
  { anno: "1708", testo: "Si iscrive a giurisprudenza all'università di Napoli" },
  { anno: "1712", testo: "A 16 anni si laurea in diritto civile ed ecclesiastico" },
  { anno: "1718", testo: "Giudice del Regio Portulano di Napoli" },
  { anno: "1723", testo: "Lascia l'avvocatura per seguire la vocazione" },
  { anno: "1726", testo: "21 dicembre: è ordinato sacerdote", evidenza: true },
  { anno: "1732", testo: "9 novembre: fonda a Scala la Congregazione del Santissimo Redentore" },
  { anno: "1748", testo: "Pubblica la Theologia Moralis" },
  { anno: "1762", testo: "Diventa vescovo di Sant'Agata de' Goti" },
  { anno: "1775", testo: "Lascia la diocesi per la malattia e si ritira a Pagani" },
  { anno: "1787", testo: "1° agosto: muore a Pagani" },
  { anno: "1815", testo: "15 settembre: beatificato da papa Pio VII" },
  { anno: "1839", testo: "Canonizzato da papa Gregorio XVI" },
  { anno: "1871", testo: "Papa Pio IX lo proclama Dottore della Chiesa" },
  { anno: "1950", testo: "Papa Pio XII lo dichiara patrono dei confessori e dei moralisti" },
  { anno: "2026", testo: "21 dicembre: 300 anni dalla sua ordinazione sacerdotale", evidenza: true },
];

export const metadata: Metadata = { title: "Santo titolare" };

const RITRATTO = sizedImage(
  "https://res.cloudinary.com/dksk2bjyd/image/upload/v1781359764/santalfonso/santalfonso-ritratto.avif",
  700
);

export default function SantoTitolarePage() {
  return (
    <>
      <PageTitle
        kicker="Santo titolare"
        title={
          <>
            <span style={{
              background: "linear-gradient(90deg, var(--azure-deep), var(--azure))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Sant&apos;Alfonso</span>
            {" "}
            <span style={{ color: "var(--ink)" }}>Maria de&apos; Liguori</span>
          </>
        }
        lead="Vescovo e Dottore della Chiesa (1696 – 1787): avvocato, sacerdote dei poveri, fondatore dei Redentoristi, scrittore e maestro di misericordia."
      />

      {/* Ritratto + testo iniziale */}
      <section style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="container">
          <div className="santo-grid">
            <div className="santo-ritratto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={RITRATTO}
                alt="Ritratto di Sant'Alfonso Maria de' Liguori"
                style={{
                  width: "100%",
                  display: "block",
                  borderRadius: "var(--r-md)",
                  border: "1px solid var(--rule)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                }}
              />
              <p style={{ fontSize: 12, color: "var(--ink-mute)", marginTop: 8, textAlign: "center" }}>
                Sant&apos;Alfonso Maria de&apos; Liguori (1696–1787)
              </p>
            </div>

            <article className="prose-parish" style={{ paddingBottom: 64 }}>
              <aside id="ordinazione" className={`santo-anniversario ${serif.variable}`} aria-labelledby="anniversario-titolo">
                <p className="santo-anniversario__eyebrow">300° Anniversario</p>
                <h2 id="anniversario-titolo" className="santo-anniversario__title">
                  Ordinazione sacerdotale di Sant&apos;Alfonso
                </h2>
                <p className="santo-anniversario__date">
                  <span>21 dicembre 1726</span> – <span>21 dicembre 2026</span>
                </p>
                <p>
                  Il 21 dicembre 1726 Sant&apos;Alfonso, che aveva lasciato una brillante carriera di avvocato,
                  fu ordinato sacerdote a Napoli. Da quel giorno dedicò tutta la vita ai più poveri e ai più
                  lontani: trecento anni dopo la nostra parrocchia, che porta il suo nome, fa memoria di quel
                  «sì» che ha cambiato la sua vita e quella di tanti.
                </p>
              </aside>

              <h2>La giovinezza</h2>
              <p>
                Sant&apos;Alfonso Maria de&apos; Liguori nacque il 27 settembre 1696 a Marianella, alle porte di Napoli,
                primo degli otto figli di Giuseppe de&apos; Liguori, ufficiale della marina del Regno, e di Anna
                Maria Caterina Cavalieri. Come si usava nelle famiglie nobili del tempo studiò in casa lettere e
                scienze, ma anche pittura e musica: è suo il canto natalizio più amato d&apos;Italia, «Tu scendi
                dalle stelle».
              </p>
              <p>
                Dotato di un&apos;intelligenza fuori dal comune, nel 1708 si iscrisse alla facoltà di
                giurisprudenza dell&apos;università di Napoli e a soli 16 anni si laureò in diritto civile ed
                ecclesiastico, con il massimo dei voti e con quattro anni di anticipo sull&apos;età prevista
                dalle leggi del tempo.
              </p>

              <h2>L&apos;avvocato più celebre di Napoli</h2>
              <p>
                In pochi anni divenne uno degli avvocati più stimati del foro napoletano: nel 1718 fu nominato
                giudice del Regio Portulano di Napoli e in seguito ambasciatore del viceré, il cardinale
                Althann. Per circa un decennio difese con successo le cause che gli venivano affidate.
              </p>
              <p>
                Spinto però da una vocazione sempre più forte, nel 1723 abbandonò la professione, rinunciando
                a ricchezza e prestigio, e scelse di diventare sacerdote nonostante la decisa opposizione del
                padre.
              </p>

              <h2>Sacerdote dei poveri</h2>
              <p>
                Fu ordinato sacerdote il 21 dicembre 1726 e cominciò subito il suo ministero tra la gente più
                povera e abbandonata. Non si concedeva riposo: predicava nei paesi intorno al Vesuvio, lungo la
                costiera amalfitana e nelle contrade di campagna più isolate dell&apos;Appennino, fino in Puglia e
                in Calabria, dove nessuno andava ad annunciare il Vangelo.
              </p>
              <p>
                A Napoli diede vita alle «cappelle serotine»: riunioni serali in cui popolani, artigiani e
                lavoratori si ritrovavano per pregare, imparare le verità della fede e sostenersi a vicenda.
                Divennero una vera scuola di vita cristiana e uno strumento di riscatto sociale per i poveri
                della città.
              </p>

              <h2>Il fondatore dei Redentoristi</h2>
              <p>
                Colpito dall&apos;abbandono spirituale e materiale dei contadini e dei pastori del Regno di
                Napoli, il 9 novembre 1732 a Scala, sopra Amalfi, fondò la Congregazione del Santissimo
                Redentore. Lo scopo era seguire l&apos;esempio di Gesù Cristo annunciando la Parola di Dio alle
                persone più abbandonate, soprattutto ai poveri. Ancora oggi i Redentoristi portano avanti la sua
                opera missionaria in tutto il mondo.
              </p>

              <h2>Lo scrittore e il maestro di preghiera</h2>
              <p>
                Per raggiungere anche chi non poteva ascoltarlo di persona, Sant&apos;Alfonso si dedicò con
                altrettanto slancio all&apos;«apostolato della penna». Scrisse 111 opere, grandi e piccole:
                alcune hanno avuto centinaia di edizioni e sono state tradotte nella maggior parte delle lingue
                del mondo. Fu uno degli scrittori cattolici più letti di sempre.
              </p>
              <p>
                Al centro dei suoi scritti c&apos;è la preghiera, che considerava il mezzo necessario e sicuro per
                ottenere la salvezza e tutte le grazie di cui abbiamo bisogno. Lo diceva con una frase rimasta
                celebre: «Chi prega si salva, chi non prega si danna!».
              </p>
              <ParishEpigraph reference="Sant'Alfonso Maria de' Liguori">
                Dio non nega ad alcuno la grazia della preghiera,{" "}
                <br />
                con la quale si ottiene l&apos;aiuto{" "}
                <br />
                a vincere ogni concupiscenza e ogni tentazione.
              </ParishEpigraph>

              <h2>Il maestro della morale e della misericordia</h2>
              <p>
                Nel 1748 pubblicò la <em>Theologia Moralis</em>, la sua principale opera teologica. È una sintesi equilibrata tra le esigenze della legge di Dio e il cammino della
                coscienza di ogni persona, tanto che papa Leone XIII lo definì «il più insigne e il più mite dei
                moralisti».
              </p>
              <p>
                In un&apos;epoca segnata dal rigorismo giansenista, Sant&apos;Alfonso chiedeva ai confessori di
                mostrare ai penitenti l&apos;abbraccio gioioso di Dio Padre e la sua misericordia infinita: la
                Confessione doveva essere un&apos;esperienza di perdono e di incoraggiamento, non di paura.
              </p>

              <h2>Vescovo di Sant&apos;Agata de&apos; Goti</h2>
              <p>
                Nel 1762, ormai anziano, fu nominato vescovo di Sant&apos;Agata de&apos; Goti, nel Beneventano.
                Guidò la diocesi con la stessa passione missionaria finché, nel 1775, la malattia lo costrinse
                a rinunciare. Si ritirò tra i suoi confratelli a Pagani, nel Salernitano, dove morì il 1°
                agosto 1787, a quasi 91 anni. La Chiesa ne celebra la memoria proprio il 1° agosto.
              </p>

              <h2>La santità accessibile a tutti</h2>
              <p>
                Uno dei suoi insegnamenti più belli è che la santità non è riservata a pochi: ogni cristiano,
                qualunque sia la sua condizione sociale o la sua vocazione, può raggiungere la perfezione
                dell&apos;amore nella propria vita di ogni giorno.
              </p>
              <p>
                Fu beatificato da papa Pio VII il 15 settembre 1815 e canonizzato da papa Gregorio XVI nel
                1839. Nel 1871 papa Pio IX lo proclamò Dottore della Chiesa e nel 1950 papa Pio XII lo dichiarò
                patrono dei confessori e dei moralisti. Sant&apos;Alfonso rimane una delle figure più amate e
                attuali della spiritualità cattolica.
              </p>

              <h2>Le date della sua vita</h2>
              <ol className="santo-timeline">
                {TAPPE.map((t) => (
                  <li key={t.anno + t.testo} className={t.evidenza ? "is-highlight" : undefined}>
                    <span className="santo-timeline__anno">{t.anno}</span>
                    <span className="santo-timeline__testo">{t.testo}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      {/* Libri consigliati */}
      {libri.length > 0 && (
        <section style={{ background: "var(--bg-soft)", paddingTop: 64, paddingBottom: 64 }}>
          <div className="container">
            <div style={{ marginBottom: 40 }}>
              <span className="kicker">Scritti</span>
              <h2 style={{ marginTop: 14 }}>Opere principali</h2>
            </div>
            <BookGrid libri={libri} />
          </div>
        </section>
      )}
    </>
  );
}
