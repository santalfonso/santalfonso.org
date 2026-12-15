import type { NextConfig } from "next";

/**
 * Header di sicurezza per tutte le pagine. Versione prudente: non limita script, immagini
 * né iframe (mappa di Google, video YouTube), solo chi può incorniciare il sito e cosa
 * il browser può fare di propria iniziativa.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // solo HTTPS per un anno (senza includeSubDomains: eventuali sottodomini restano liberi)
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // non "no-referrer": i video YouTube incorporati non partono senza referrer
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // fullscreen, appunti e condivisione restano consentiti (video, "Copia link", "Condividi")
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

/**
 * Indirizzi del vecchio sito Joomla (su Aruba fino a dicembre 2026), ancora indicizzati da Google
 * e usati in link e condivisioni: rimandano in modo permanente alle pagine nuove.
 * L'ordine conta: vince la prima regola che corrisponde, quindi le generiche stanno in fondo.
 */
const OLD = "/parrocchia/index.php";
const OLD_SITE_REDIRECTS = [
  { source: OLD, destination: "/" },
  { source: `${OLD}/contatti`, destination: "/contatti" },
  { source: `${OLD}/contatti-offcanvas`, destination: "/contatti" },
  { source: `${OLD}/dove-siamo`, destination: "/dove-siamo" },
  { source: `${OLD}/dove-siamo-offcanvas`, destination: "/dove-siamo" },
  { source: `${OLD}/risorse/:path*`, destination: "/risorse" },
  { source: `${OLD}/news/:path*`, destination: "/news" },
  { source: `${OLD}/component/zoo/:path*`, destination: "/news" },
  { source: `${OLD}/storia`, destination: "/parrocchia" },
  { source: `${OLD}/storia/storia-parrocchia`, destination: "/parrocchia/storia" },
  { source: `${OLD}/storia/santo-titolare`, destination: "/parrocchia/santo-titolare" },
  { source: `${OLD}/storia/gruppi-parrocchiali`, destination: "/parrocchia/gruppi-parrocchiali" },
  { source: `${OLD}/storia/servizi-parrocchiali`, destination: "/parrocchia/servizi-parrocchiali" },
  { source: `${OLD}/storia/2015-12-06-15-42-55`, destination: "/parrocchia/visite-pontefici" },
  { source: `${OLD}/storia/:path*`, destination: "/parrocchia" },
  { source: `${OLD}/2-non-categorizzato/52-cinquantesimo`, destination: "/giubileo/indulgenza-plenaria" },
  { source: `${OLD}/2-non-categorizzato/48-privacy-policy`, destination: "/privacy-policy" },
  { source: `${OLD}/2-non-categorizzato/47-cookie-policy`, destination: "/cookie-policy" },
  { source: `${OLD}/:path*`, destination: "/" },
  // documenti e immagini caricati sul vecchio sito
  { source: "/parrocchia/images/documenti/:path*", destination: "/risorse" },
  { source: "/parrocchia/images/:path*", destination: "/" },
  { source: "/parrocchia/media/:path*", destination: "/news" },
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: {
      // i file vanno direttamente dal browser a Cloudinary: alle azioni arrivano solo testi
      bodySizeLimit: "5mb",
    },
  },
  async redirects() {
    return [
      { source: "/admin/configurazioni", destination: "/admin/impostazioni/configurazioni", permanent: false },
      ...OLD_SITE_REDIRECTS,
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // escluso il download dei file: object-src 'none' può bloccare il visualizzatore PDF
        source: "/:path((?!risorse/\\d+/file$).*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
