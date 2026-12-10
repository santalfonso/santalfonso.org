import { Cormorant_Garamond } from "next/font/google";

/** Carattere serif per i titoli solenni (anniversario di Sant'Alfonso): solo dove serve. */
export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
