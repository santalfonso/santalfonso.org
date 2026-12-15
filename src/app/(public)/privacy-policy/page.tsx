import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { PRIVACY_POLICY_HTML } from "@/content/legal";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageTitle kicker="Privacy policy" title="Informativa sulla Privacy" />
      <section style={{ paddingTop: 0 }}>
        {/* testo statico del vecchio sito (src/content/legal.ts), nessun contenuto inserito dagli utenti */}
        <div className="container-narrow prose-parish legal-text" dangerouslySetInnerHTML={{ __html: PRIVACY_POLICY_HTML }} />
      </section>
    </>
  );
}
