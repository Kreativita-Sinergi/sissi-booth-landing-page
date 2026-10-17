/**
 * Warna merek untuk gambar yang dibuat saat build (pratinjau tautan & ikon).
 * ImageResponse tidak membaca CSS/Tailwind, jadi warna diulang di sini (harus sama dengan `@theme` globals.css).
 */
export const brand = {
  orange: "#f1702c",
  orangeSoft: "#fff1e8",
  charcoal: "#292e31",
  fg: "#101828",
  subtle: "#667085",
  edge: "#e4e7ec",
  white: "#ffffff",
} as const;
