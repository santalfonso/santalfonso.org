import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { COOKIE_POLICY_HTML } from "@/content/legal";

export const metadata: Metadata = { title: "Cookie policy" };

export default function CookiePolicyPage() {
  return (
    <>
      <PageTitle kicker="Cookie policy" title="Cookie Policy" />
      <section style={{ paddingTop: 0 }}>
        {/* testo statico del vecchio sito (src/content/legal.ts), nessun contenuto inserito dagli utenti */}
        <div className="container-narrow prose-parish legal-text" dangerouslySetInnerHTML={{ __html: COOKIE_POLICY_HTML }} />
      </section>
    </>
  );
}
