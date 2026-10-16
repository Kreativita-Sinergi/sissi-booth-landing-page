import { Bebas_Neue, Caveat, Dancing_Script, Great_Vibes, Pacifico, Permanent_Marker, Playfair_Display, Righteous } from "next/font/google";

/**
 * Font booth (sama dengan fotobox-app/assets/fonts) untuk pratinjau & editor tema. Bagel Fat One, Archivo Black,
 * Space Grotesk, Space Mono sudah dimuat root layout (--font-bagel, --font-archivo, --font-grotesk, --font-space-mono).
 */
const pacifico = Pacifico({ variable: "--font-pacifico", weight: "400", subsets: ["latin"], preload: false });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], preload: false });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], preload: false });
const bebas = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"], preload: false });
const righteous = Righteous({ variable: "--font-righteous", weight: "400", subsets: ["latin"], preload: false });
const dancing = Dancing_Script({ variable: "--font-dancing", subsets: ["latin"], preload: false });
const marker = Permanent_Marker({ variable: "--font-marker", weight: "400", subsets: ["latin"], preload: false });
const vibes = Great_Vibes({ variable: "--font-vibes", weight: "400", subsets: ["latin"], preload: false });

/** Kelas yang memasang semua variabel font booth (pasang di akar pratinjau/editor). */
export const boothFonts = [pacifico, caveat, playfair, bebas, righteous, dancing, marker, vibes].map((f) => f.variable).join(" ");

const VARS: Record<string, string> = {
  BagelFatOne: "--font-bagel",
  ArchivoBlack: "--font-archivo",
  SpaceGrotesk: "--font-grotesk",
  SpaceMono: "--font-space-mono",
  Pacifico: "--font-pacifico",
  Caveat: "--font-caveat",
  PlayfairDisplay: "--font-playfair",
  BebasNeue: "--font-bebas",
  Righteous: "--font-righteous",
  DancingScript: "--font-dancing",
  PermanentMarker: "--font-marker",
  GreatVibes: "--font-vibes",
};

/** Font yang mengikuti gaya tema (`@display` dll.) → nama family sungguhan. */
export function resolveFont(family: string | undefined, style?: { font_display: string; font_heading: string; font_body: string }) {
  if (!family?.startsWith("@") || !style) return family;
  return { "@display": style.font_display, "@heading": style.font_heading, "@body": style.font_body }[family] ?? style.font_body;
}

/** font-family CSS untuk nama family booth (atau token tema bila `style` diberikan). */
export function fontFamily(family?: string, style?: { font_display: string; font_heading: string; font_body: string }) {
  const f = resolveFont(family, style);
  const v = f ? VARS[f] : undefined;
  return v ? `var(${v}), sans-serif` : "sans-serif";
}
