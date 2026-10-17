import type { Accent } from "@/constants/content";

/** Latar tint lembut per aksen (string utuh agar terdeteksi Tailwind). */
export const accentBg: Record<Accent, string> = {
  pink: "bg-booth-pink/12",
  blue: "bg-booth-blue/10",
  green: "bg-booth-green/15",
  orange: "bg-brand-soft",
  lilac: "bg-booth-lilac/18",
  yellow: "bg-booth-yellow/25",
  white: "bg-white",
};

/** Warna ikon/teks aksen di atas tint. */
export const accentText: Record<Accent, string> = {
  pink: "text-[#c2185b]",
  blue: "text-booth-blue",
  green: "text-[#15803d]",
  orange: "text-brand-ink",
  lilac: "text-[#6d4bd8]",
  yellow: "text-[#a16207]",
  white: "text-fg",
};
