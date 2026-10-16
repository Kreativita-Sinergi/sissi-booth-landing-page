import { CANVAS, STRIP_MODELS, bounds, stripElements, uid, type Orientation } from "./theme-layout";
import type { StripPhoto, ThemeAttract, ThemeBox, ThemeColors, ThemeElement, ThemeLayout, ThemeShadow, ThemeStyle } from "./types";

/**
 * Mode mudah editor tema (api.md §9.1b): isian formulir sederhana → gaya + susunan Layar tunggu (format yang sama dengan
 * mode lanjutan). Isian disimpan di `theme.easy` agar formulir bisa dibuka lagi. Tombol MULAI & teks persetujuan selalu
 * dibuat, jadi tema mode mudah selalu siap dipakai booth.
 */

export type EasyLayout = "tengah" | "kiri" | "bawah";
export type EasyFont = "modern" | "ceria" | "elegan" | "klasik" | "tegas" | "santai";
export type EasyButton = "polos" | "bulat" | "pil" | "tegas" | "garis" | "sticker" | "tiga-d" | "kaca" | "neon";
export type EasyArt = "strip" | "gambar" | "none";

export type EasyConfig = {
  v: 1;
  layout: EasyLayout;
  bg_color: string;
  bg_image: string | null;
  /** Penggelap di atas foto latar (0–70 %) agar tulisan terbaca. */
  bg_dim: number;
  title: string;
  subtitle: string;
  button: string;
  logo: string | null;
  font: EasyFont;
  /** Warna judul (juga warna tulisan dasar tema). */
  text_color: string;
  /** Warna subjudul & teks persetujuan. */
  subtitle_color: string;
  button_color: string;
  button_text_color: string;
  /** Template gaya tombol (`EASY_BUTTONS`). */
  button_style: EasyButton;
  /** Hiasan di samping tulisan (susunan Kiri). */
  art: EasyArt;
  art_image: string | null;
  strip_colors: string[];
  /** Model contoh foto (`STRIP_MODELS` key) & isi kotaknya. */
  strip_model: string;
  strip_photo: StripPhoto;
  strip_images: string[];
  show_event: boolean;
  show_price: boolean;
  show_gif: boolean;
  show_free: boolean;
};

export const EASY_DEFAULT: EasyConfig = {
  v: 1,
  layout: "tengah",
  bg_color: "#F4F6FA",
  bg_image: null,
  bg_dim: 30,
  title: "Cekrek dulu, yuk!",
  subtitle: "Sentuh tombol di bawah untuk mulai foto.",
  button: "MULAI FOTO",
  logo: null,
  font: "modern",
  text_color: "#111827",
  subtitle_color: "#374151",
  button_color: "#2563EB",
  button_text_color: "#FFFFFF",
  button_style: "bulat",
  art: "strip",
  art_image: null,
  strip_colors: ["#FF5FA2", "#3D7BFF", "#3DDC84", "#FF8A3D"],
  strip_model: "pasangan",
  strip_photo: "silhouette",
  strip_images: [],
  show_event: true,
  show_price: true,
  show_gif: false,
  show_free: false,
};

/** Pasangan huruf: judul / tombol & label / teks. `weight` = tebal judul & tombol. */
export const EASY_FONTS: Record<EasyFont, { label: string; display: string; heading: string; body: string; weight: number; scale: number }> = {
  modern: { label: "Modern", display: "SpaceGrotesk", heading: "SpaceGrotesk", body: "SpaceGrotesk", weight: 700, scale: 1 },
  ceria: { label: "Ceria", display: "BagelFatOne", heading: "ArchivoBlack", body: "SpaceGrotesk", weight: 400, scale: 1 },
  elegan: { label: "Elegan", display: "GreatVibes", heading: "PlayfairDisplay", body: "PlayfairDisplay", weight: 400, scale: 1.25 },
  klasik: { label: "Klasik", display: "PlayfairDisplay", heading: "PlayfairDisplay", body: "SpaceGrotesk", weight: 700, scale: 1 },
  tegas: { label: "Tegas", display: "BebasNeue", heading: "BebasNeue", body: "SpaceGrotesk", weight: 400, scale: 1.25 },
  santai: { label: "Santai", display: "Pacifico", heading: "Righteous", body: "SpaceGrotesk", weight: 400, scale: 0.95 },
};

export const EASY_LAYOUTS: { value: EasyLayout; label: string; hint: string }[] = [
  { value: "tengah", label: "Tengah", hint: "Tulisan & tombol di tengah layar" },
  { value: "kiri", label: "Kiri", hint: "Tulisan di kiri, hiasan di kanan" },
  { value: "bawah", label: "Foto penuh", hint: "Foto latar penuh, tulisan di bawah" },
];

/** Contoh kombinasi latar & tombol siap pakai: [latar, tombol, tulisan tombol]. Warna tulisan diatur sendiri. */
export const EASY_PALETTES: { label: string; colors: [string, string, string] }[] = [
  { label: "Bersih", colors: ["#F4F6FA", "#2563EB", "#FFFFFF"] },
  { label: "Kuning Sissi", colors: ["#FFE24A", "#FF5FA2", "#111111"] },
  { label: "Malam", colors: ["#0F172A", "#F59E0B", "#111111"] },
  { label: "Pastel", colors: ["#FCE7F3", "#DB2777", "#FFFFFF"] },
  { label: "Hutan", colors: ["#ECFDF5", "#059669", "#FFFFFF"] },
  { label: "Elegan", colors: ["#FAF3EE", "#C9A27E", "#FFFFFF"] },
];

/** #RRGGBB lebih gelap (0–1). */
function darken(hex: string, k: number) {
  const n = parseInt(hex.slice(1, 7), 16);
  const ch = (v: number) => Math.round(v * (1 - k)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`.toUpperCase();
}

/**
 * Template gaya tombol: bentuk, garis, bayangan. Warna dari isian (tombol & tulisan tombol); `text` = warna tulisan
 * yang dipaksa template (mis. Garis memakai warna tombol untuk tulisannya).
 */
export const EASY_BUTTONS: Record<EasyButton, { label: string; make: (color: string, text: string) => { box: Omit<ThemeBox, "padding">; text?: string } }> = {
  polos: { label: "Polos", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 12, shadow: null } }) },
  bulat: { label: "Bulat lembut", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 28, shadow: { x: 0, y: 8, blur: 24, color: "#00000033" } } }) },
  pil: { label: "Pil", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 999, shadow: { x: 0, y: 6, blur: 16, color: "#00000029" } } }) },
  tegas: { label: "Tegas", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 0, shadow: null } }) },
  garis: { label: "Garis", make: (c) => ({ box: { fill: "", stroke: 4, stroke_color: c, radius: 16, shadow: null }, text: c }) },
  sticker: { label: "Sticker", make: (c) => ({ box: { fill: c, stroke: 4, stroke_color: "#111111", radius: 20, shadow: { x: 8, y: 8, blur: 0, color: "#111111" } } }) },
  "tiga-d": { label: "3D", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 18, shadow: { x: 0, y: 10, blur: 0, color: darken(c, 0.35) } } }) },
  kaca: { label: "Kaca", make: (c) => ({ box: { fill: `${c.slice(0, 7)}55`, stroke: 2, stroke_color: "#FFFFFFAA", radius: 999, shadow: { x: 0, y: 8, blur: 30, color: "#0000002E" } } }) },
  neon: { label: "Neon", make: (c) => ({ box: { fill: c, stroke: 0, stroke_color: c, radius: 999, shadow: { x: 0, y: 0, blur: 32, color: `${c.slice(0, 7)}CC` } } }) },
};

const r1 = (v: number) => Math.round(v * 10) / 10;
const softShadow: ThemeShadow = { x: 0, y: 8, blur: 24, color: "#00000033" };
const buttonOf = (c: EasyConfig) => (EASY_BUTTONS[c.button_style] ?? EASY_BUTTONS.bulat).make(c.button_color, c.button_text_color);

/** Gaya tema dari isian (dipakai juga layar booth lain). */
export function easyStyle(c: EasyConfig): ThemeStyle {
  const f = EASY_FONTS[c.font];
  const b = buttonOf(c).box;
  return {
    font_display: f.display,
    font_heading: f.heading,
    font_body: f.body,
    button_color: c.button_color,
    button_text: c.button_text_color,
    radius: Math.min(40, b.radius),
    stroke: Math.min(12, b.stroke),
    stroke_color: b.stroke > 0 ? b.stroke_color.slice(0, 7) : c.text_color,
    shadow: b.shadow ? { ...b.shadow } : null,
    background_image: null,
  };
}

export function easyColors(c: EasyConfig): ThemeColors {
  return { background: c.bg_color, surface: "#FFFFFF", primary: c.button_color, ink: c.text_color };
}

/** Susunan satu orientasi dari isian. */
function layoutFor(c: EasyConfig, o: Orientation): ThemeLayout {
  const { w: W, h: H } = CANVAS[o];
  const P = o === "portrait";
  const M = 64;
  const f = EASY_FONTS[c.font];
  const els: ThemeElement[] = [];
  const el = (e: Omit<ThemeElement, "rotation" | "show"> & Partial<ThemeElement>): ThemeElement => ({ rotation: 0, show: "always", ...e });
  const text = (id: string, t: string, font: string, size: number, x: number, y: number, w: number, h: number, align: "left" | "center", weight = 400, extra: Partial<ThemeElement> = {}) =>
    el({ id, type: "text", text: t, font, size: r1(size), weight, color: c.text_color, align, x: r1(x), y: r1(y), w: r1(w), h: r1(h), ...extra });
  const soft = !!buttonOf(c).box.shadow;
  const pill = (fill: string, color: string): Partial<ThemeElement> => ({ color, box: { fill, stroke: 0, stroke_color: c.text_color, radius: 999, padding: 0, shadow: soft ? { ...softShadow, y: 4, blur: 12 } : null } });

  // Penggelap foto latar (tidak bisa dipindah di mode mudah).
  if (c.bg_image && c.bg_dim > 0) {
    const a = Math.round((c.bg_dim / 100) * 255).toString(16).padStart(2, "0").toUpperCase();
    const gradient = c.layout === "bawah";
    els.push(el({ id: "gelap", type: "shape", shape: "rect", x: 0, y: gradient ? H * 0.35 : 0, w: W, h: gradient ? H * 0.65 : H, box: { fill: `#000000${a}`, stroke: 0, stroke_color: "#000000", radius: 0, padding: 0, shadow: null }, locked: true }));
  }

  // Pita atas: logo kiri, nama acara / harga kanan.
  if (c.logo) els.push(el({ id: "logo", type: "image", asset_id: c.logo, x: M, y: 40, w: P ? 300 : 260, h: P ? 110 : 90 }));
  const chipW = P ? 300 : 260;
  if (c.show_price) els.push(text("harga", "Mulai {price}", "@heading", P ? 26 : 22, W - M - chipW, 52, chipW, P ? 64 : 56, "center", 700, { bind: "price", show: "kiosk", ...pill("#FFFFFFE6", "#111111") }));
  if (c.show_event) els.push(text("acara", "{event}", "@heading", P ? 26 : 22, W - M - chipW - (P ? 120 : 140), 52, chipW + (P ? 120 : 140), P ? 64 : 56, "center", 700, { bind: "event", show: "event", ...pill("#FFFFFFE6", "#111111") }));

  const title = (size: number, x: number, y: number, w: number, h: number, align: "left" | "center") =>
    els.push(text("judul", c.title || " ", "@display", size * f.scale, x, y, w, h, align, f.weight, { line: 1.05 }));
  const sub = (size: number, x: number, y: number, w: number, h: number, align: "left" | "center") =>
    c.subtitle.trim() && els.push(text("subjudul", c.subtitle, "@body", size, x, y, w, h, align, 500, { color: c.subtitle_color }));
  const button = (x: number, y: number, w: number, h: number, size: number) => {
    const b = buttonOf(c);
    els.push(el({ id: "mulai", type: "button", bind: "start", text: c.button || "MULAI", font: "@heading", size, weight: f.weight >= 700 ? 700 : 400, color: b.text ?? c.button_text_color, align: "center", icon: "arrow-right", icon_pos: "right", x, y, w, h, box: { ...b.box, padding: r1(size * 0.9) } }));
  };
  const consentColor = c.subtitle_color;
  const consent = (align: "left" | "center") =>
    els.push(el({ id: "persetujuan", type: "consent", bind: "consent", font: "@body", size: P ? 20 : 15, weight: 500, color: consentColor, align, x: M, y: H - (P ? 75 : 62), w: W - M * 2, h: P ? 27 : 24 }));
  const art = (x: number, y: number, w: number, h: number) => {
    if (c.art === "gambar" && c.art_image) els.push(el({ id: "hiasan", type: "image", asset_id: c.art_image, x, y, w, h }));
    if (c.art === "strip") {
      // Model contoh foto dipaskan ke kotak hiasan (tetap proporsional, di tengah).
      const m = STRIP_MODELS.find((s) => s.key === c.strip_model) ?? STRIP_MODELS[2];
      const raw = stripElements(m, o, "#111111", c.strip_photo).map((e, i) => ({
        ...e,
        colors: (i === 1 ? [...c.strip_colors].reverse() : c.strip_colors).slice(0, m.n),
        images: c.strip_photo === "image" && c.strip_images.length ? c.strip_images : undefined,
      }));
      const b = bounds(raw);
      const k = Math.min((w * 0.92) / b.w, (h * 0.92) / b.h);
      raw.forEach((e, i) =>
        els.push({ ...e, id: `strip-${i + 1}`, x: r1(x + (w - b.w * k) / 2 + (e.x - b.x) * k), y: r1(y + (h - b.h * k) / 2 + (e.y - b.y) * k), w: r1(e.w * k), h: r1(e.h * k) }),
      );
    }
  };
  const extras = (gx: number, gy: number, gs: number, fx: number, fy: number) => {
    if (c.show_gif) els.push(el({ id: "gif", type: "shape", bind: "gif", show: "gif", shape: "burst", text: "GIF +\nBOOMERANG", font: "@heading", size: gs * 0.12, color: "#111111", align: "center", weight: 700, x: r1(gx), y: r1(gy), w: gs, h: gs, rotation: -12, box: { fill: "#FF8A3D", stroke: 0, stroke_color: "#111111", radius: 0, padding: 0, shadow: soft ? { ...softShadow } : null } }));
    if (c.show_free) els.push(text("gratis", "GRATIS CETAK!", "@heading", P ? 28 : 22, fx, fy, P ? 300 : 240, P ? 68 : 56, "center", 700, { bind: "free", show: "event", rotation: 6, ...pill("#FFFFFF", "#111111") }));
  };

  if (c.layout === "tengah") {
    if (P) {
      title(132, M, 560, W - M * 2, 360, "center");
      sub(38, M + 60, 930, W - M * 2 - 120, 140, "center");
      button(150, 1130, W - 300, 150, 46);
      extras(W - M - 230, 300, 230, M + 20, 1360);
    } else {
      title(100, 170, 240, W - 340, 200, "center");
      sub(28, 270, 450, W - 540, 80, "center");
      button((W - 440) / 2, 570, 440, 112, 34);
      extras(W - M - 190, 150, 190, M + 30, 640);
    }
    consent("center");
  } else if (c.layout === "kiri") {
    if (P) {
      title(118, M, 200, W - M * 2, 300, "center");
      sub(32, M + 60, 510, W - M * 2 - 120, 110, "center");
      art(M + 60, 650, W - M * 2 - 120, 760);
      button(M, 1480, W - M * 2, 140, 44);
      extras(W - M - 220, 1220, 220, M + 20, 1300);
    } else {
      title(96, M, 210, 700, 240, "left");
      sub(26, M, 460, 680, 90, "left");
      button(M, 590, 420, 108, 32);
      art(780, 130, 600, 680);
      extras(W - M - 180, 640, 180, 780, 700);
    }
    consent(P ? "center" : "left");
  } else {
    // Foto penuh: tulisan di bagian bawah (penggelap bergradasi di bawah); warna tulisan tetap pilihan pengguna.
    if (P) {
      title(120, M, 1060, W - M * 2, 300, "center");
      sub(34, M + 40, 1370, W - M * 2 - 80, 110, "center");
      button(150, 1560, W - 300, 150, 46);
      extras(W - M - 230, 200, 230, M, 220);
    } else {
      title(88, M, 470, 860, 200, "left");
      sub(26, M, 680, 820, 80, "left");
      button(W - M - 420, 640, 420, 112, 34);
      extras(W - M - 190, 150, 190, W - M - 300, 540);
    }
    consent(P ? "center" : "left");
  }
  return { background: { color: c.bg_color, image: c.bg_image, fit: "cover" }, elements: els.map((e) => (e.id === "gelap" ? e : { ...e, id: e.id || uid() })) };
}

/** Isian → gaya, warna, & susunan landscape + portrait (keduanya diatur, bukan otomatis). */
export function buildEasy(c: EasyConfig): { style: ThemeStyle; colors: ThemeColors; attract: ThemeAttract } {
  return { style: easyStyle(c), colors: easyColors(c), attract: { landscape: layoutFor(c, "landscape"), portrait: layoutFor(c, "portrait") } };
}

/** Isian tersimpan (bisa dari versi lama) → lengkap dengan nilai bawaan. */
export function readEasy(raw: unknown): EasyConfig | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Partial<EasyConfig> & { shape?: string };
  const c = { ...EASY_DEFAULT, ...r, v: 1 as const };
  // Isian versi awal: shape (kotak/bulat/pil) → template tombol; subjudul ikut warna judul.
  if (!r.button_style && r.shape) c.button_style = r.shape === "kotak" ? "polos" : r.shape === "pil" ? "pil" : "bulat";
  if (!r.subtitle_color) c.subtitle_color = c.text_color;
  if (!(c.button_style in EASY_BUTTONS)) c.button_style = "bulat";
  if (!STRIP_MODELS.some((m) => m.key === c.strip_model)) c.strip_model = "pasangan";
  return c;
}
