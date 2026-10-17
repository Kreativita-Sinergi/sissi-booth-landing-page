import type { StripFrame, StripPhoto, ThemeBind, ThemeBox, ThemeElement, ThemeElementType, ThemeLayout, ThemeShadow, ThemeShow, ThemeStyle } from "./types";

/** Logika susunan Layar tunggu (api.md §9.1a) — dipakai editor tema & pratinjau. Aplikasi booth meniru `autoPortrait`. */

export type Orientation = "landscape" | "portrait";

export const CANVAS: Record<Orientation, { w: number; h: number }> = {
  landscape: { w: 1440, h: 900 },
  portrait: { w: 1080, h: 1920 },
};

/** Font yang tertanam di aplikasi booth: nama family → label. CSS var dari `booth-fonts.ts`. */
export const FONTS: { family: string; label: string }[] = [
  { family: "BagelFatOne", label: "Bagel Fat One" },
  { family: "ArchivoBlack", label: "Archivo Black" },
  { family: "SpaceGrotesk", label: "Space Grotesk" },
  { family: "SpaceMono", label: "Space Mono" },
  { family: "Pacifico", label: "Pacifico" },
  { family: "Caveat", label: "Caveat" },
  { family: "PlayfairDisplay", label: "Playfair Display" },
  { family: "BebasNeue", label: "Bebas Neue" },
  { family: "Righteous", label: "Righteous" },
  { family: "DancingScript", label: "Dancing Script" },
  { family: "PermanentMarker", label: "Permanent Marker" },
  { family: "GreatVibes", label: "Great Vibes" },
];

/** Font elemen yang mengikuti gaya tema (berubah bila font tema diganti di tab Gaya). */
export const FONT_TOKENS: { token: "@display" | "@heading" | "@body"; key: "font_display" | "font_heading" | "font_body"; label: string }[] = [
  { token: "@display", key: "font_display", label: "Font judul" },
  { token: "@heading", key: "font_heading", label: "Font tombol & label" },
  { token: "@body", key: "font_body", label: "Font teks" },
];

export const MAX_ELEMENTS = 80;

/** Contoh isi variabel di editor & pratinjau. */
export const SAMPLE = { event: "Nikahan Rara & Dimas", price: "Rp25.000" };

export type PreviewMode = { mode: "kiosk" | "event"; gif: boolean };

export function isVisible(e: ThemeElement, p: PreviewMode) {
  switch (e.show) {
    case "event":
      return p.mode === "event";
    case "kiosk":
      return p.mode === "kiosk";
    case "gif":
      return p.gif;
    default:
      return true;
  }
}

export function fillText(t: string) {
  return t.replaceAll("{event}", SAMPLE.event).replaceAll("{price}", SAMPLE.price);
}

export const CONSENT_TEXT = "Dengan mulai, kamu setuju fotomu disimpan sementara (maks. 30 hari) buat dikirim ke kamu.";

export const SHOW_LABEL: Record<ThemeShow, string> = {
  always: "Selalu",
  event: "Hanya mode event",
  kiosk: "Hanya mode kiosk",
  gif: "Hanya bila GIF aktif",
};

export function uid(prefix = "el") {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Gaya awal tema baru: polos & netral (bukan Sticker Bomb) — tombol biru, sudut membulat, tanpa garis & bayangan. */
export const PLAIN_STYLE: ThemeStyle = {
  font_display: "SpaceGrotesk",
  font_heading: "SpaceGrotesk",
  font_body: "SpaceGrotesk",
  button_color: "#2563EB",
  button_text: "#FFFFFF",
  radius: 16,
  stroke: 0,
  stroke_color: "#111111",
  shadow: null,
  background_image: null,
};

export const shadowOf = (v: number, color: string): ThemeShadow | null => (v > 0 ? { x: v, y: v, blur: 0, color } : null);

/** Kotak sesuai gaya tema. */
export function styleBox(st: ThemeStyle, fill: string, over: Partial<ThemeBox> = {}): ThemeBox {
  return { fill, stroke: st.stroke, stroke_color: st.stroke_color, radius: st.radius, padding: 0, shadow: st.shadow ? { ...st.shadow } : null, ...over };
}

/** Elemen baru di tengah kanvas, memakai gaya tema. */
export function newElement(type: Exclude<ThemeElementType, "button" | "consent">, o: Orientation, st: ThemeStyle, ink: string, extra: Partial<ThemeElement> = {}): ThemeElement {
  const c = CANVAS[o];
  const w = extra.w ?? { text: 600, shape: 180, image: 300, strip: 200 }[type];
  const h = extra.h ?? { text: 90, shape: 180, image: 300, strip: 600 }[type];
  const base: ThemeElement = { id: uid(type), type, x: Math.round((c.w - w) / 2), y: Math.round((c.h - h) / 2), w, h, rotation: 0, show: "always" };
  switch (type) {
    case "text":
      return { ...base, text: "Tulisan baru", font: "@display", size: 72, weight: 400, color: ink, align: "center", box: null, ...extra };
    case "shape":
      return { ...base, shape: "star", box: styleBox(st, "#FF5FA2", { radius: 0 }), ...extra };
    case "image":
      return { ...base, ...extra };
    case "strip":
      return { ...base, colors: ["#FF5FA2", "#3D7BFF", "#3DDC84", "#FF8A3D"], text: "SISSI BOOTH · FOTO SERU", ...extra };
  }
}

/** Model contoh foto (tombol Tambah → Contoh foto). `pair` = dua strip miring sekaligus. */
export type StripModel = { key: string; label: string; frame: StripFrame; n: number; w: number; h: number; text: string; pair?: boolean };
export const STRIP_MODELS: StripModel[] = [
  { key: "strip4", label: "Strip 4 foto", frame: "strip", n: 4, w: 200, h: 600, text: "SISSI BOOTH · FOTO SERU" },
  { key: "strip3", label: "Strip 3 foto", frame: "strip", n: 3, w: 200, h: 600, text: "SISSI BOOTH · FOTO SERU" },
  { key: "pasangan", label: "Sepasang strip", frame: "strip", n: 4, w: 200, h: 600, text: "SISSI BOOTH · FOTO SERU", pair: true },
  { key: "grid4", label: "4R · 4 foto", frame: "grid", n: 4, w: 360, h: 540, text: "SISSI BOOTH" },
  { key: "dua", label: "4R · 2 foto", frame: "strip", n: 2, w: 360, h: 540, text: "SISSI BOOTH" },
  // "4R mendatar" (frame landscape, 2 foto berdampingan) disembunyikan 2026-10-17 — jarang dipakai; tema lama yang
  // memakainya tetap tampil (renderer web & aplikasi masih mendukung), mode mudah menggantinya ke "Sepasang strip".
  { key: "polaroid", label: "Polaroid", frame: "polaroid", n: 1, w: 320, h: 390, text: "momen seru hari ini" },
];

export const STRIP_PHOTOS: { value: StripPhoto; label: string }[] = [
  { value: "camera", label: "Ikon kamera" },
  { value: "image", label: "Foto contoh" },
  { value: "plain", label: "Polos" },
  { value: "smile", label: "Wajah ceria" },
  { value: "silhouette", label: "Siluet" },
];

export const SLOT_COLORS = ["#FF5FA2", "#3D7BFF", "#3DDC84", "#FF8A3D"];

/** Elemen contoh foto dari model, di tengah kanvas (sepasang = dua elemen miring). */
export function stripElements(m: StripModel, o: Orientation, ink: string, photo: StripPhoto = "camera"): ThemeElement[] {
  const c = CANVAS[o];
  const base = (dx: number, rot: number, colors: string[]): ThemeElement => ({
    id: uid("strip"),
    type: "strip",
    frame: m.frame,
    photo,
    colors,
    text: m.text,
    color: ink,
    x: Math.round((c.w - m.w) / 2 + dx),
    y: Math.round((c.h - m.h) / 2),
    w: m.w,
    h: m.h,
    rotation: rot,
    show: "always",
  });
  const colors = SLOT_COLORS.slice(0, m.n);
  return m.pair ? [base(-m.w * 0.52, 6, colors), base(m.w * 0.52, -5, [...colors].reverse())] : [base(0, 0, colors)];
}

/** Aset sistem: elemen yang terhubung ke cara kerja booth. */
export type SystemAsset = { bind: ThemeBind; label: string; hint: string; required: boolean; make: (o: Orientation, st: ThemeStyle, ink: string) => ThemeElement };

export const SYSTEM_ASSETS: SystemAsset[] = [
  {
    bind: "start",
    label: "Tombol MULAI",
    hint: "Dipencet tamu untuk mulai sesi foto.",
    required: true,
    make: (o, st) => {
      const c = CANVAS[o];
      const big = o === "portrait";
      const w = big ? 600 : 360;
      const h = big ? 136 : 104;
      const size = big ? 44 : 32;
      return {
        id: uid("mulai"),
        type: "button",
        bind: "start",
        x: Math.round((c.w - w) / 2),
        y: c.h - h - (big ? 160 : 120),
        w,
        h,
        rotation: 0,
        show: "always",
        text: "MULAI FOTO",
        font: "@heading",
        size,
        weight: st.font_heading === "SpaceGrotesk" ? 700 : 400,
        color: st.button_text,
        align: "center",
        icon: "arrow-right",
        icon_pos: "right",
        box: styleBox(st, st.button_color, { padding: Math.round(size * 0.9) }),
      };
    },
  },
  {
    bind: "consent",
    label: "Teks persetujuan",
    hint: "Isi dari aplikasi (lama simpan foto). Wajib menurut aturan privasi.",
    required: true,
    make: (o, st, ink) => {
      const c = CANVAS[o];
      const big = o === "portrait";
      return { id: uid("persetujuan"), type: "consent", bind: "consent", x: 64, y: c.h - (big ? 75 : 70), w: c.w - 128, h: big ? 27 : 24, rotation: 0, show: "always", font: "@body", size: big ? 20 : 15, weight: 500, color: ink, align: "center" };
    },
  },
  {
    bind: "event",
    label: "Nama acara",
    hint: "Tampil di mode event; isinya nama acara dari pengaturan booth.",
    required: false,
    make: (o, st, ink) => ({ ...newElement("text", o, st, ink, { w: 320, h: 56, text: "{event}", font: "@heading", size: 22, show: "event", box: styleBox(st, "#FFFFFF", { radius: 999, shadow: null, stroke: Math.min(3, st.stroke) }) }), id: uid("acara"), bind: "event" }),
  },
  {
    bind: "price",
    label: "Harga mulai",
    hint: "Tampil di mode kiosk; isinya harga paket termurah.",
    required: false,
    make: (o, st, ink) => ({ ...newElement("text", o, st, ink, { w: 240, h: 56, text: "Mulai {price}", font: "@heading", size: 22, show: "kiosk", box: styleBox(st, "#FFFFFF", { radius: 999, shadow: null, stroke: Math.min(3, st.stroke) }) }), id: uid("harga"), bind: "price" }),
  },
  {
    bind: "gif",
    label: "Stiker GIF",
    hint: "Tampil hanya bila GIF & boomerang aktif di booth.",
    required: false,
    make: (o, st, ink) => ({ ...newElement("shape", o, st, ink, { w: 200, h: 200, shape: "burst", text: "GIF +\nBOOMERANG", font: "@heading", size: 20, color: ink, align: "center", weight: 400, show: "gif", rotation: -12, box: styleBox(st, "#FF8A3D", { radius: 0 }) }), id: uid("gif"), bind: "gif" }),
  },
  {
    bind: "free",
    label: "Label gratis cetak",
    hint: "Tampil di mode event (tamu tidak bayar).",
    required: false,
    make: (o, st, ink) => ({ ...newElement("text", o, st, ink, { w: 260, h: 60, text: "GRATIS CETAK!", font: "@heading", size: 24, show: "event", rotation: 6, box: styleBox(st, "#FFFFFF", { radius: 999 }) }), id: uid("gratis"), bind: "free" }),
  },
];

/** Kelengkapan aset wajib satu susunan. */
export function layoutStatus(l: ThemeLayout) {
  const count = (b: ThemeBind) => l.elements.filter((e) => e.bind === b || (b === "start" && e.type === "button") || (b === "consent" && e.type === "consent")).length;
  return { start: count("start"), consent: count("consent") };
}

/** Daftar kekurangan (kosong = siap dipakai booth). Portrait null = mengikuti landscape. */
export function missing(landscape: ThemeLayout, portrait: ThemeLayout | null): string[] {
  const out: string[] = [];
  for (const [name, l] of [["landscape", landscape], ["portrait", portrait]] as const) {
    if (!l) continue;
    const s = layoutStatus(l);
    if (s.start === 0) out.push(`Tombol MULAI di ${name}`);
    if (s.consent === 0) out.push(`Teks persetujuan di ${name}`);
  }
  return out;
}

type Box = { x: number; y: number; w: number; h: number };

export function bounds(els: Box[]): Box {
  const x0 = Math.min(...els.map((e) => e.x));
  const y0 = Math.min(...els.map((e) => e.y));
  const x1 = Math.max(...els.map((e) => e.x + e.w));
  const y1 = Math.max(...els.map((e) => e.y + e.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

const r1 = (v: number) => Math.round(v * 10) / 10;

function scaleShadow(s: ThemeShadow | null | undefined, k: number): ThemeShadow | null {
  return s ? { ...s, x: r1(s.x * k), y: r1(s.y * k), blur: r1(s.blur * k) } : null;
}

/** Skala elemen relatif ke titik asal kelompok → posisi baru. Garis & bayangan ikut (dibatasi 1,6×). */
export function scaleEl(e: ThemeElement, from: Box, s: number, ox: number, oy: number): ThemeElement {
  const k = Math.min(s, 1.6);
  const out: ThemeElement = { ...e, x: r1(ox + (e.x - from.x) * s), y: r1(oy + (e.y - from.y) * s), w: r1(e.w * s), h: r1(e.h * s) };
  if (e.size) out.size = r1(e.size * s);
  if (e.spacing) out.spacing = r1(e.spacing * s);
  if (e.text_stroke) out.text_stroke = { ...e.text_stroke, width: r1(e.text_stroke.width * k) };
  if (e.text_shadow) out.text_shadow = scaleShadow(e.text_shadow, k);
  if (e.box)
    out.box = { ...e.box, stroke: r1(e.box.stroke * k), padding: r1(e.box.padding * s), shadow: scaleShadow(e.box.shadow, k), radius: e.box.radius === 999 ? 999 : r1(e.box.radius * k) };
  return out;
}

/**
 * Susunan portrait otomatis dari landscape (tombol "Pakai susunan landscape"; juga dipakai booth bila portrait null):
 * 1. Pita atas (elemen yang seluruhnya di 140 px teratas, mis. logo & chip) tetap di atas, diperbesar 1,2×; yang di kanan
 *    tetap rata kanan.
 * 2. Tombol MULAI & teks persetujuan turun ke bawah, selebar layar (952 px).
 * 3. Sisanya dibagi kolom kiri/kanan (titik tengah elemen), tiap kolom diperbesar selebar 952 px lalu ditumpuk
 *    atas → bawah (kiri dulu); bila tidak muat, semua kolom diperkecil bersama. Teks lebar jadi rata tengah.
 */
export function autoPortrait(l: ThemeLayout): ThemeLayout {
  const L = CANVAS.landscape;
  const P = CANVAS.portrait;
  const M = 64;
  const W = P.w - M * 2;
  const top: ThemeElement[] = [];
  const left: ThemeElement[] = [];
  const right: ThemeElement[] = [];
  let button: ThemeElement | undefined;
  let consent: ThemeElement | undefined;
  for (const e of l.elements) {
    if (e.type === "button") button = e;
    else if (e.type === "consent") consent = e;
    else if (e.y + e.h <= 140) top.push(e);
    else if (e.x + e.w / 2 < L.w / 2) left.push(e);
    else right.push(e);
  }
  const placed = new Map<string, ThemeElement>();
  // Pita atas sedikit diperbesar (layar portrait dilihat lebih dekat), tetap menempel ke sisinya.
  for (const e of top) {
    const b = { x: e.x, y: e.y, w: e.w, h: e.h };
    const rightSide = e.x + e.w / 2 >= L.w / 2;
    const ox = rightSide ? P.w - (L.w - e.x - e.w) - e.w * 1.2 : e.x;
    placed.set(e.id, scaleEl(e, b, 1.2, ox, e.y));
  }

  // Bawah: persetujuan menempel tepi bawah, tombol di atasnya.
  let bottom = P.h - 48;
  if (consent) {
    const h = r1(consent.h * 1.35);
    const c = { ...consent, x: M, w: W, h, y: r1(bottom - h), size: r1((consent.size ?? 15) * 1.33), align: "center" as const };
    placed.set(c.id, c);
    bottom = c.y - 32;
  }
  if (button) {
    const h = r1(button.h * 1.3);
    const b = scaleEl(button, button, 1.3, M, 0);
    placed.set(b.id, { ...b, x: M, w: W, h, y: r1(bottom - h), size: r1((button.size ?? 32) * 1.375) });
    bottom = bottom - h;
  }

  // Tengah: kolom ditumpuk.
  const cols = [left, right].filter((c) => c.length > 0).map((els) => ({ els, b: bounds(els) }));
  const gap = 40;
  const areaTop = 160;
  const areaH = bottom - 40 - areaTop;
  const scales = cols.map((c) => W / c.b.w);
  const need = cols.reduce((n, c, i) => n + c.b.h * scales[i], 0) + gap * Math.max(0, cols.length - 1);
  const fit = need > areaH ? areaH / need : 1;
  let y = areaTop + (need * fit < areaH ? (areaH - need * fit) / 2 : 0);
  cols.forEach((c, i) => {
    const s = scales[i] * fit;
    const ox = (P.w - c.b.w * s) / 2;
    for (const e of c.els) {
      const n = scaleEl(e, c.b, s, ox, y);
      if ((n.type === "text" || n.type === "shape") && n.align === "left" && n.w >= W * 0.6) n.align = "center";
      placed.set(n.id, n);
    }
    y += c.b.h * s + gap;
  });

  return { background: { ...l.background }, elements: l.elements.map((e) => placed.get(e.id) ?? e) };
}
