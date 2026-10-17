"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalSpaceAround,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalSpaceAround,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BringToFront,
  Check,
  CircleAlert,
  Circle,
  Copy,
  Eye,
  EyeOff,
  Heart,
  ImagePlus,
  Keyboard,
  Layers,
  Loader2,
  Lock,
  LockOpen,
  Minus,
  Monitor,
  Paintbrush,
  Plug,
  Plus,
  Redo2,
  RotateCcw,
  SendToBack,
  Smartphone,
  Sparkles,
  Square,
  Star,
  Trash2,
  Type,
  Undo2,
  Wand2,
} from "lucide-react";
import { cn } from "@/components/shared/cn";
import type { ActionState } from "@/lib/dash/action-state";
import { boothFonts, fontFamily } from "@/lib/dash/booth-fonts";
import type { UploadAssetResult } from "@/lib/dash/template-actions";
import type { DesignResult } from "@/lib/dash/theme-actions";
import {
  CANVAS,
  FONT_TOKENS,
  PLAIN_STYLE,
  MAX_ELEMENTS,
  SHOW_LABEL,
  SLOT_COLORS,
  STRIP_MODELS,
  STRIP_PHOTOS,
  SYSTEM_ASSETS,
  autoPortrait,
  bounds,
  isVisible,
  layoutStatus,
  missing,
  newElement,
  stripElements,
  styleBox,
  uid,
  type Orientation,
  type PreviewMode,
  type StripModel,
} from "@/lib/dash/theme-layout";
import type { StripPhoto, TemplateCategory, Theme, ThemeAttract, ThemeColors, ThemeElement, ThemeIcon, ThemeLayout, ThemeShape, ThemeShow, ThemeStyle } from "@/lib/dash/types";
import { Button, Dialog, DialogFooter, Switch } from "./client";
import { Select } from "./pickers";
import { CategoryChips } from "./theme-forms";
import type { AdvancedSeed } from "./theme-easy-editor";
import { BoxFields, ColorInput, FontPicker, MOD, NumBox, Range, Section, Seg, ShadowControl, ShortcutList } from "./theme-editor-parts";
import { ElementBody, ICONS, LayoutLayer, elementStyle } from "./theme-render";
import { IconBtn, Num } from "./template-editor-parts";

/**
 * Editor tema — mode lanjutan (api.md §9.1a): gaya semua layar + susunan bebas Layar tunggu. Kanvas = piksel desain
 * booth (1440×900 / 1080×1920) yang diperkecil. Tema baru dimulai kosong; aset sistem (tombol MULAI, teks
 * persetujuan, nama acara, harga, stiker GIF, label gratis) terhubung ke cara kerja booth. Tema baru yang belum disimpan
 * hanya ada sebagai draf di browser ini; setelah disimpan, tema yang belum lengkap tetap draf (tidak bisa dipakai booth).
 */

type Draft = {
  name: string;
  description: string;
  colors: ThemeColors;
  style: ThemeStyle;
  attract: ThemeAttract;
  category_ids: string[];
  active: boolean;
};

type Drag =
  | { kind: "move"; px: number; py: number; orig: ThemeElement[] }
  | { kind: "resize"; id: string; px: number; py: number; orig: ThemeElement; sx: -1 | 0 | 1; sy: -1 | 0 | 1; prop: boolean }
  | { kind: "rotate"; id: string; orig: ThemeElement }
  | { kind: "marquee"; x0: number; y0: number; x1: number; y1: number; add: boolean; base: string[] };

type Guide = { axis: "x" | "y"; at: number };
type AlignHow = "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom";

const MAX_FILE = 4 * 1024 * 1024;
const SAFE = 64;
const HANDLES: [-1 | 0 | 1, -1 | 0 | 1][] = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
];
const SHAPES: { shape: ThemeShape; label: string; icon: typeof Star; fill: string }[] = [
  { shape: "star", label: "Bintang", icon: Star, fill: "#FF5FA2" },
  { shape: "burst", label: "Ledakan", icon: Sparkles, fill: "#FF8A3D" },
  { shape: "heart", label: "Hati", icon: Heart, fill: "#FF5FA2" },
  { shape: "circle", label: "Bulat", icon: Circle, fill: "#3DDC84" },
  { shape: "rect", label: "Kotak", icon: Square, fill: "#FFFFFF" },
];
const TYPE_LABEL: Record<ThemeElement["type"], string> = { text: "Tulisan", button: "Tombol MULAI", consent: "Teks persetujuan", image: "Gambar", shape: "Stiker", strip: "Contoh foto" };
/** Nama lapisan di daftar & label sorot kanvas: isi tulisan, atau jenis elemen. */
function layerName(e: ThemeElement) {
  return e.type === "text" || e.type === "button" || (e.type === "shape" && e.text) ? (e.text ?? "").replace(/\n/g, " ") || TYPE_LABEL[e.type] : TYPE_LABEL[e.type];
}
const BIND_LABEL = Object.fromEntries(SYSTEM_ASSETS.map((a) => [a.bind, a.label])) as Record<string, string>;
const SHOW_OPTIONS = (Object.keys(SHOW_LABEL) as ThemeShow[]).map((k) => ({ value: k, label: SHOW_LABEL[k] }));
const ICON_OPTIONS: { value: ThemeIcon; label: string }[] = [
  { value: "", label: "Tanpa ikon" },
  { value: "arrow-right", label: "Panah" },
  { value: "camera", label: "Kamera" },
  { value: "play", label: "Putar" },
  { value: "sparkles", label: "Kilau" },
  { value: "heart", label: "Hati" },
  { value: "star", label: "Bintang" },
  { value: "hand", label: "Tangan" },
];

const draftKey = (role: string) => `sb-theme-draft-${role}`;

function snapshot(t: Theme): Draft {
  return { name: t.name, description: t.description, colors: t.colors, style: t.style, attract: t.attract, category_ids: t.categories.map((c) => c.id), active: t.active };
}

function blankDraft(): Draft {
  const style = PLAIN_STYLE;
  // Latar abu sangat muda agar kotak pilihan putih di layar lain tetap terlihat.
  const colors = { background: "#F4F6FA", surface: "#FFFFFF", primary: "#2563EB", ink: "#111827" };
  return {
    name: "Tema baru",
    description: "",
    colors,
    style,
    attract: { landscape: { background: { color: colors.background, image: null, fit: "cover" }, elements: [] }, portrait: null },
    category_ids: [],
    active: false,
  };
}

const layoutOf = (d: Draft, o: Orientation): ThemeLayout => (o === "landscape" ? d.attract.landscape : (d.attract.portrait ?? autoPortrait(d.attract.landscape)));

const rad = (deg: number) => (deg * Math.PI) / 180;
const r1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const zoomBy = (z: number, d: number) => clamp(Math.round((z + d) * 100) / 100, 0.5, 4);

function rotate(x: number, y: number, deg: number) {
  const c = Math.cos(rad(deg));
  const s = Math.sin(rad(deg));
  return { x: x * c - y * s, y: x * s + y * c };
}

const isSystemOnly = (e: ThemeElement) => e.type === "button" || e.type === "consent";

export function ThemeEditor({
  theme,
  role,
  categories,
  backHref,
  save,
  create,
  uploadAsset,
  seed,
}: {
  /** null = tema baru (belum ada di server). */
  theme: Theme | null;
  /** Tema baru yang dipindah dari mode mudah (belum disimpan): isi awal kanvas. */
  seed?: AdvancedSeed;
  role: "admin" | "owner";
  categories: TemplateCategory[];
  backHref: string;
  save: (id: string, payload: string) => Promise<ActionState>;
  create: (payload: string) => Promise<DesignResult>;
  uploadAsset: (f: FormData) => Promise<UploadAssetResult>;
}) {
  const isNew = theme === null;
  const router = useRouter();
  const initial = (): Draft => (theme ? snapshot(theme) : seed ? { ...seed, active: false } : blankDraft());
  const [draft, setDraft] = useState<Draft>(initial);
  const [saved, setSaved] = useState(() => (seed ? "" : JSON.stringify(initial())));
  const [assets, setAssets] = useState<Record<string, string>>(theme?.assets ?? seed?.assets ?? {});
  const [o, setO] = useState<Orientation>("landscape");
  const [preview, setPreview] = useState<PreviewMode>({ mode: "kiosk", gif: true });
  const [tab, setTab] = useState<"tambah" | "lapisan" | "latar" | "gaya" | "info">("tambah");
  const [sel, setSel] = useState<string[]>([]);
  // Elemen di bawah kursor (daftar Lapisan / kanvas) → garis sorot di kanvas, seperti Photoshop.
  const [hover, setHover] = useState<string | null>(null);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [guides, setGuides] = useState<Guide[]>([]);
  const [marquee, setMarquee] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [fit, setFit] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [busy, setBusy] = useState<"" | "save" | "upload">("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string; list?: string[] } | null>(null);
  const [ask, setAsk] = useState<null | "leave" | "portrait">(null);
  const [keys, setKeys] = useState(false);
  const [addPhoto, setAddPhoto] = useState<StripPhoto>("camera");
  const [restore, setRestore] = useState<{ draft: Draft; assets: Record<string, string> } | null>(null);
  const hist = useRef<{ past: Draft[]; future: Draft[] }>({ past: [], future: [] });
  const [hv, setHv] = useState({ past: 0, future: 0 });
  const drag = useRef<Drag | null>(null);
  const clip = useRef<ThemeElement[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const fileEl = useRef<HTMLInputElement>(null);
  const bgFileEl = useRef<HTMLInputElement>(null);
  const draftRef = useRef(draft);
  useLayoutEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  const C = CANVAS[o];
  const k = fit * zoom;
  const layout = layoutOf(draft, o);
  const auto = o === "portrait" && draft.attract.portrait === null;
  const selEls = layout.elements.filter((e) => sel.includes(e.id));
  const el = selEls.length === 1 ? selEls[0] : null;
  const dirty = JSON.stringify(draft) !== saved;
  const ink = draft.colors.ink;
  const lacks = missing(draft.attract.landscape, draft.attract.portrait);
  const status = layoutStatus(layout);

  // --- draf tema baru di browser (belum masuk daftar tema sampai disimpan) ---
  useEffect(() => {
    if (!isNew || seed) return;
    try {
      const raw = localStorage.getItem(draftKey(role));
      if (!raw) return;
      const d = JSON.parse(raw) as { draft: Draft; assets: Record<string, string> };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- membaca penyimpanan browser sekali saat dibuka
      if (d.draft?.attract?.landscape) setRestore(d);
    } catch {
      // penyimpanan browser tidak tersedia — mulai kosong
    }
  }, [isNew, role, seed]);
  useEffect(() => {
    if (!isNew || !dirty || restore) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(draftKey(role), JSON.stringify({ draft, assets }));
      } catch {
        // abaikan (mode privat / penuh)
      }
    }, 500);
    return () => clearTimeout(t);
  }, [assets, dirty, draft, isNew, restore, role]);

  // --- riwayat ---
  const syncHv = useCallback(() => setHv({ past: hist.current.past.length, future: hist.current.future.length }), []);
  const record = useCallback(() => {
    hist.current.past.push(draftRef.current);
    if (hist.current.past.length > 150) hist.current.past.shift();
    hist.current.future = [];
    syncHv();
  }, [syncHv]);
  const apply = useCallback(
    (fn: (d: Draft) => Draft, rec = true) => {
      if (rec) record();
      setDraft((d) => fn(d));
    },
    [record],
  );
  const undo = useCallback(() => {
    const p = hist.current.past.pop();
    if (!p) return;
    hist.current.future.push(draftRef.current);
    setDraft(p);
    syncHv();
  }, [syncHv]);
  const redo = useCallback(() => {
    const f = hist.current.future.pop();
    if (!f) return;
    hist.current.past.push(draftRef.current);
    setDraft(f);
    syncHv();
  }, [syncHv]);

  const setLayout = useCallback(
    (fn: (l: ThemeLayout) => ThemeLayout, rec = true) => apply((d) => ({ ...d, attract: { ...d.attract, [o]: fn(layoutOf(d, o)) } }), rec),
    [apply, o],
  );
  const patchEls = useCallback(
    (ids: string[], patch: Partial<ThemeElement> | ((e: ThemeElement) => Partial<ThemeElement>), rec = true) =>
      setLayout((l) => ({ ...l, elements: l.elements.map((e) => (ids.includes(e.id) ? { ...e, ...(typeof patch === "function" ? patch(e) : patch) } : e)) }), rec),
    [setLayout],
  );
  const patchEl = useCallback((id: string, patch: Partial<ThemeElement> | ((e: ThemeElement) => Partial<ThemeElement>), rec = true) => patchEls([id], patch, rec), [patchEls]);

  // --- skala kanvas ---
  useLayoutEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const f = () => setFit(Math.max(0.05, Math.min((w.clientWidth - 48) / C.w, (w.clientHeight - 48) / C.h)));
    f();
    const ro = new ResizeObserver(f);
    ro.observe(w);
    return () => ro.disconnect();
  }, [C.w, C.h]);

  useEffect(() => {
    if (!dirty || isNew) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty, isNew]);

  // --- simpan ---
  const doSave = useCallback(async () => {
    setBusy("save");
    setMsg(null);
    const d = draftRef.current;
    const body: Record<string, unknown> = { name: d.name, description: d.description, colors: d.colors, style: d.style, attract: d.attract, category_ids: d.category_ids, easy: null };
    if (role === "admin" && !isNew) body.active = d.active;
    const json = JSON.stringify(body);
    const r: DesignResult = isNew ? await create(json) : await save(theme!.id, json);
    setBusy("");
    const todo = missing(d.attract.landscape, d.attract.portrait);
    if (r.ok) {
      setSaved(JSON.stringify(d));
      setMsg({ ok: true, text: todo.length ? `Disimpan sebagai draf. Belum bisa dipakai booth — kurang: ${todo.join(", ")}.` : "Tema disimpan dan siap dipakai booth." });
      if (isNew && r.id) {
        try {
          localStorage.removeItem(draftKey(role));
        } catch {
          // abaikan
        }
        router.replace(`${backHref}/${r.id}`);
      }
    } else {
      setMsg({ ok: false, text: r.message ?? "Tema gagal disimpan.", list: r.fields ? Object.values(r.fields).slice(0, 4) : undefined });
    }
  }, [backHref, create, isNew, role, router, save, theme]);

  // --- tambah elemen ---
  const add = (...els: ThemeElement[]) => {
    if (layout.elements.length + els.length > MAX_ELEMENTS) {
      setMsg({ ok: false, text: `Maksimal ${MAX_ELEMENTS} elemen per susunan.` });
      return;
    }
    setLayout((l) => ({ ...l, elements: [...l.elements, ...els] }));
    setSel(els.map((e) => e.id));
  };
  const addSystem = (bind: (typeof SYSTEM_ASSETS)[number]["bind"]) => {
    const a = SYSTEM_ASSETS.find((x) => x.bind === bind)!;
    const existing = layout.elements.find((e) => e.bind === bind || (bind === "start" && e.type === "button") || (bind === "consent" && e.type === "consent"));
    if (a.required && existing) {
      setSel([existing.id]);
      return;
    }
    add(a.make(o, draft.style, ink));
  };
  const addText = (preset: "judul" | "sub" | "kecil" | "pil") => {
    const st = draft.style;
    const map = {
      judul: { text: "Judul baru", font: "@display", size: 96, w: 760, h: 110, weight: 400 },
      sub: { text: "Tulisan pendek di sini", font: "@body", size: 30, w: 700, h: 80, weight: 700 },
      kecil: { text: "Keterangan kecil", font: "@body", size: 18, w: 520, h: 40, weight: 500 },
      pil: { text: "LABEL", font: "@heading", size: 22, w: 220, h: 56, weight: 400 },
    }[preset];
    const e = newElement("text", o, st, ink, map);
    if (preset === "pil") e.box = styleBox(st, "#FFFFFF", { radius: 999, shadow: null, stroke: Math.min(3, st.stroke) });
    add(e);
  };
  /** Unggah satu gambar ke penyimpanan aset → id (null bila gagal; pesan ditampilkan). */
  const uploadImage = async (file: File | undefined) => {
    if (!file) return null;
    if (!["image/png", "image/jpeg"].includes(file.type)) return (setMsg({ ok: false, text: "Gambar harus PNG atau JPG." }), null);
    if (file.size > MAX_FILE) return (setMsg({ ok: false, text: "Gambar maksimal 4 MB. Perkecil dulu (mis. simpan sebagai JPG)." }), null);
    setBusy("upload");
    const f = new FormData();
    f.set("file", file);
    const r = await uploadAsset(f);
    setBusy("");
    if (!r.ok) return (setMsg({ ok: false, text: r.message }), null);
    setAssets((a) => ({ ...a, [r.asset.id]: r.asset.url }));
    return r.asset;
  };
  const upload = async (file: File | undefined, target: "element" | "background") => {
    const asset = await uploadImage(file);
    if (!asset) return;
    const r = { asset };
    if (target === "background") {
      setLayout((l) => ({ ...l, background: { ...l.background, image: r.asset.id } }));
      return;
    }
    const w = Math.min(420, C.w * 0.4);
    const h = (w * r.asset.height) / Math.max(1, r.asset.width);
    add({ id: uid("gambar"), type: "image", asset_id: r.asset.id, x: Math.round((C.w - w) / 2), y: Math.round((C.h - h) / 2), w: r1(w), h: r1(h), rotation: 0, show: "always" });
  };

  // --- pilihan & lapisan ---
  const cur = useCallback(() => layoutOf(draftRef.current, o), [o]);
  const remove = useCallback(
    (ids: string[]) => {
      if (!ids.length) return;
      setLayout((l) => ({ ...l, elements: l.elements.filter((x) => !ids.includes(x.id)) }));
      setSel([]);
    },
    [setLayout],
  );
  /** Salinan elemen dengan id baru; tombol MULAI/persetujuan tidak digandakan bila sudah ada di susunan tujuan. */
  const cloneInto = useCallback((src: ThemeElement[], target: ThemeLayout, dx: number, dy: number) => {
    const skipped: string[] = [];
    const taken = new Set(target.elements.filter(isSystemOnly).map((e) => e.type));
    const out = src.filter((e) => {
      if (isSystemOnly(e) && taken.has(e.type)) {
        skipped.push(TYPE_LABEL[e.type]);
        return false;
      }
      if (isSystemOnly(e)) taken.add(e.type);
      return true;
    });
    return { els: out.map((e) => ({ ...e, id: uid(e.type), x: e.x + dx, y: e.y + dy })), skipped };
  }, []);
  const insert = useCallback(
    (src: ThemeElement[], dx: number, dy: number, why: string) => {
      const { els, skipped } = cloneInto(src, layoutOf(draftRef.current, o), dx, dy);
      if (skipped.length) setMsg({ ok: false, text: `${[...new Set(skipped)].join(" & ")} ${why}` });
      if (!els.length) return;
      setLayout((x) => ({ ...x, elements: [...x.elements, ...els] }));
      setSel(els.map((e) => e.id));
    },
    [cloneInto, o, setLayout],
  );
  const duplicate = useCallback((ids: string[]) => insert(layoutOf(draftRef.current, o).elements.filter((e) => ids.includes(e.id)), 24, 24, "hanya boleh satu."), [insert, o]);
  const paste = useCallback(() => {
    if (!clip.current.length) return;
    insert(clip.current, 24, 24, "sudah ada di susunan ini.");
    clip.current = clip.current.map((e) => ({ ...e, x: e.x + 24, y: e.y + 24 }));
  }, [insert]);
  const reorder = useCallback(
    (ids: string[], to: "up" | "down" | "front" | "back") =>
      setLayout((l) => {
        const els = [...l.elements];
        const picked = els.filter((e) => ids.includes(e.id));
        if (to === "front") return { ...l, elements: [...els.filter((e) => !ids.includes(e.id)), ...picked] };
        if (to === "back") return { ...l, elements: [...picked, ...els.filter((e) => !ids.includes(e.id))] };
        const order = to === "up" ? [...els.keys()].reverse() : [...els.keys()];
        for (const i of order) {
          if (!ids.includes(els[i].id)) continue;
          const j = i + (to === "up" ? 1 : -1);
          if (j < 0 || j >= els.length || ids.includes(els[j].id)) continue;
          [els[i], els[j]] = [els[j], els[i]];
        }
        return { ...l, elements: els };
      }),
    [setLayout],
  );
  /** Rata: satu elemen → terhadap kanvas; banyak → terhadap kotak pilihan. */
  const align = useCallback(
    (how: AlignHow) => {
      const els = layoutOf(draftRef.current, o).elements.filter((e) => sel.includes(e.id) && !e.locked);
      if (!els.length) return;
      const b = els.length === 1 ? { x: 0, y: 0, w: C.w, h: C.h } : bounds(els);
      patchEls(
        els.map((e) => e.id),
        (e) =>
          ({
            left: { x: b.x },
            hcenter: { x: r1(b.x + (b.w - e.w) / 2) },
            right: { x: r1(b.x + b.w - e.w) },
            top: { y: b.y },
            vcenter: { y: r1(b.y + (b.h - e.h) / 2) },
            bottom: { y: r1(b.y + b.h - e.h) },
          })[how],
      );
    },
    [C.h, C.w, o, patchEls, sel],
  );
  const distribute = (axis: "x" | "y") => {
    const els = [...selEls].sort((a, b) => (axis === "x" ? a.x - b.x : a.y - b.y));
    if (els.length < 3) return;
    const b = bounds(els);
    const total = els.reduce((n, e) => n + (axis === "x" ? e.w : e.h), 0);
    const gap = ((axis === "x" ? b.w : b.h) - total) / (els.length - 1);
    let p = axis === "x" ? b.x : b.y;
    const pos = new Map<string, number>();
    for (const e of els) {
      pos.set(e.id, r1(p));
      p += (axis === "x" ? e.w : e.h) + gap;
    }
    patchEls(
      els.map((e) => e.id),
      (e) => (axis === "x" ? { x: pos.get(e.id)! } : { y: pos.get(e.id)! }),
    );
  };
  const toggleHidden = useCallback(
    (ids: string[]) =>
      setHidden((h) => {
        const n = new Set(h);
        const allHidden = ids.every((id) => n.has(id));
        for (const id of ids) {
          if (allHidden) n.delete(id);
          else n.add(id);
        }
        return n;
      }),
    [],
  );

  // --- seret ---
  const toCanvas = (ev: { clientX: number; clientY: number }) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / k, y: (ev.clientY - r.top) / k };
  };
  const capture = (ev: React.PointerEvent) => {
    ev.stopPropagation();
    ev.preventDefault();
    stage.current?.setPointerCapture(ev.pointerId);
  };
  const onElementDown = (ev: React.PointerEvent, e: ThemeElement) => {
    capture(ev);
    let ids = sel;
    if (ev.shiftKey) {
      setSel(sel.includes(e.id) ? sel.filter((x) => x !== e.id) : [...sel, e.id]);
      return;
    }
    if (!sel.includes(e.id)) {
      ids = [e.id];
      setSel(ids);
    }
    const movable = layout.elements.filter((x) => ids.includes(x.id) && !x.locked);
    if (!movable.length) return;
    record();
    const p = toCanvas(ev);
    drag.current = { kind: "move", px: p.x, py: p.y, orig: movable };
  };
  const onStageDown = (ev: React.PointerEvent) => {
    capture(ev);
    const p = toCanvas(ev);
    drag.current = { kind: "marquee", x0: p.x, y0: p.y, x1: p.x, y1: p.y, add: ev.shiftKey, base: ev.shiftKey ? sel : [] };
    if (!ev.shiftKey) setSel([]);
  };
  const snapBox = (b: { x: number; y: number; w: number; h: number }, others: ThemeElement[], alt: boolean) => {
    if (alt) return { dx: 0, dy: 0, g: [] as Guide[] };
    const thr = 6 / k;
    const xs = [0, SAFE, C.w / 2, C.w - SAFE, C.w, ...others.flatMap((x) => [x.x, x.x + x.w / 2, x.x + x.w])];
    const ys = [0, SAFE, C.h / 2, C.h - SAFE, C.h, ...others.flatMap((x) => [x.y, x.y + x.h / 2, x.y + x.h])];
    const best = (vals: number[], targets: number[]) => {
      let r: { d: number; delta: number; at: number } | null = null;
      for (const v of vals) for (const t of targets) if (Math.abs(t - v) < thr && (!r || Math.abs(t - v) < r.d)) r = { d: Math.abs(t - v), delta: t - v, at: t };
      return r;
    };
    const bx = best([b.x, b.x + b.w / 2, b.x + b.w], xs);
    const by = best([b.y, b.y + b.h / 2, b.y + b.h], ys);
    const g: Guide[] = [];
    if (bx) g.push({ axis: "x", at: bx.at });
    if (by) g.push({ axis: "y", at: by.at });
    return { dx: bx?.delta ?? 0, dy: by?.delta ?? 0, g };
  };
  const onMove = (ev: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = toCanvas(ev);
    if (d.kind === "marquee") {
      d.x1 = p.x;
      d.y1 = p.y;
      const r = { x: Math.min(d.x0, d.x1), y: Math.min(d.y0, d.y1), w: Math.abs(d.x1 - d.x0), h: Math.abs(d.y1 - d.y0) };
      if (r.w < 3 && r.h < 3) return;
      setMarquee(r);
      const hit = layout.elements.filter((e) => isVisible(e, preview) && !hidden.has(e.id) && e.x < r.x + r.w && e.x + e.w > r.x && e.y < r.y + r.h && e.y + e.h > r.y).map((e) => e.id);
      setSel([...new Set([...d.base, ...hit])]);
      return;
    }
    if (d.kind === "move") {
      const dx = p.x - d.px;
      const dy = p.y - d.py;
      const moved = d.orig.map((e) => ({ ...e, x: e.x + dx, y: e.y + dy }));
      const ids = d.orig.map((e) => e.id);
      const others = layout.elements.filter((x) => !ids.includes(x.id) && isVisible(x, preview) && !hidden.has(x.id));
      const s = snapBox(bounds(moved), others, ev.altKey);
      setGuides(s.g);
      const at = new Map(moved.map((e) => [e.id, { x: r1(e.x + s.dx), y: r1(e.y + s.dy) }]));
      patchEls(ids, (e) => at.get(e.id)!, false);
    } else if (d.kind === "resize") {
      const e = d.orig;
      const dl = rotate(p.x - d.px, p.y - d.py, -e.rotation);
      let w = Math.max(8, e.w + d.sx * dl.x);
      let h = Math.max(8, e.h + d.sy * dl.y);
      const corner = d.sx !== 0 && d.sy !== 0;
      const prop = corner && (d.prop || ev.shiftKey);
      if (prop) {
        const s = Math.max(w / e.w, h / e.h);
        w = Math.max(8, e.w * s);
        h = Math.max(8, e.h * s);
      } else {
        if (d.sx === 0) w = e.w;
        if (d.sy === 0) h = e.h;
      }
      const shift = rotate((d.sx * (w - e.w)) / 2, (d.sy * (h - e.h)) / 2, e.rotation);
      const cx = e.x + e.w / 2 + shift.x;
      const cy = e.y + e.h / 2 + shift.y;
      const patch: Partial<ThemeElement> = { x: r1(cx - w / 2), y: r1(cy - h / 2), w: r1(w), h: r1(h) };
      // Sudut tulisan/tombol = perbesar huruf ikut kotak (gaya Canva).
      if (prop && e.size && e.type !== "image" && e.type !== "strip") patch.size = r1(clamp(e.size * (w / e.w), 6, 600));
      patchEl(d.id, patch, false);
    } else {
      const e = d.orig;
      const cx = e.x + e.w / 2;
      const cy = e.y + e.h / 2;
      let a = (Math.atan2(p.y - cy, p.x - cx) * 180) / Math.PI + 90;
      if (a > 180) a -= 360;
      if (!ev.altKey) {
        const s = Math.round(a / 15) * 15;
        if (Math.abs(s - a) < 4) a = s;
      }
      patchEl(d.id, { rotation: r1(a) }, false);
    }
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    setGuides([]);
    setMarquee(null);
    if (!d || d.kind === "marquee") return;
    // Tidak bergerak sama sekali → buang catatan riwayat.
    const ids = d.kind === "move" ? d.orig.map((e) => e.id) : [d.id];
    const before = d.kind === "move" ? d.orig : [d.orig];
    const now = cur().elements.filter((x) => ids.includes(x.id));
    if (JSON.stringify(now) === JSON.stringify(before)) {
      hist.current.past.pop();
      syncHv();
    }
  };

  // --- keyboard ---
  useEffect(() => {
    const h = (ev: KeyboardEvent) => {
      const t = ev.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      const mod = ev.metaKey || ev.ctrlKey;
      const key = ev.key.toLowerCase();
      if (mod && key === "s") {
        ev.preventDefault();
        void doSave();
        return;
      }
      if (typing || ask || keys || restore) return;
      const ids = sel;
      if (mod && key === "z") {
        ev.preventDefault();
        if (ev.shiftKey) redo();
        else undo();
      } else if (mod && key === "y") {
        ev.preventDefault();
        redo();
      } else if (mod && key === "a") {
        ev.preventDefault();
        setSel(cur().elements.filter((e) => isVisible(e, preview) && !hidden.has(e.id)).map((e) => e.id));
      } else if (mod && (key === "c" || key === "x") && ids.length) {
        ev.preventDefault();
        clip.current = cur().elements.filter((e) => ids.includes(e.id));
        if (key === "x") remove(ids);
      } else if (mod && key === "v") {
        ev.preventDefault();
        paste();
      } else if (mod && key === "d" && ids.length) {
        ev.preventDefault();
        duplicate(ids);
      } else if (mod && key === "l" && ids.length) {
        ev.preventDefault();
        const lock = !cur()
          .elements.filter((e) => ids.includes(e.id))
          .every((e) => e.locked);
        patchEls(ids, { locked: lock || undefined });
      } else if (mod && ev.shiftKey && key === "h" && ids.length) {
        ev.preventDefault();
        toggleHidden(ids);
      } else if (mod && (ev.code === "BracketLeft" || ev.code === "BracketRight") && ids.length) {
        ev.preventDefault();
        reorder(ids, ev.code === "BracketRight" ? (ev.shiftKey ? "front" : "up") : ev.shiftKey ? "back" : "down");
      } else if (mod && (key === "=" || key === "+")) {
        ev.preventDefault();
        setZoom((z) => zoomBy(z, 0.25));
      } else if (mod && key === "-") {
        ev.preventDefault();
        setZoom((z) => zoomBy(z, -0.25));
      } else if (mod && key === "0") {
        ev.preventDefault();
        setZoom(1);
      } else if (mod) {
        return;
      } else if (ev.altKey && ids.length && /^Key[ADWSHV]$/.test(ev.code)) {
        ev.preventDefault();
        const m = { A: "left", D: "right", W: "top", S: "bottom", H: "hcenter", V: "vcenter" } as const;
        align(m[ev.code.slice(3) as keyof typeof m]);
      } else if ((ev.key === "Delete" || ev.key === "Backspace") && ids.length) {
        ev.preventDefault();
        remove(ids);
      } else if (ev.key === "Escape") setSel([]);
      else if (ev.key === "?") setKeys(true);
      else if (ev.key === "1" || ev.key === "2") {
        setO(ev.key === "1" ? "landscape" : "portrait");
        setSel([]);
      } else if (ids.length && ev.key.startsWith("Arrow")) {
        ev.preventDefault();
        const n = ev.shiftKey ? 10 : 1;
        const dx = ev.key === "ArrowLeft" ? -n : ev.key === "ArrowRight" ? n : 0;
        const dy = ev.key === "ArrowUp" ? -n : ev.key === "ArrowDown" ? n : 0;
        patchEls(
          cur()
            .elements.filter((e) => ids.includes(e.id) && !e.locked)
            .map((e) => e.id),
          (e) => ({ x: e.x + dx, y: e.y + dy }),
        );
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [align, ask, cur, doSave, duplicate, hidden, keys, patchEls, paste, preview, redo, remove, reorder, restore, sel, toggleHidden, undo]);

  const setStyle = (patch: Partial<ThemeStyle>) => apply((d) => ({ ...d, style: { ...d.style, ...patch } }));
  const setColors = (patch: Partial<ThemeColors>) => apply((d) => ({ ...d, colors: { ...d.colors, ...patch } }));
  const applyAutoPortrait = () => {
    apply((d) => ({ ...d, attract: { ...d.attract, portrait: autoPortrait(d.attract.landscape) } }));
    setSel([]);
  };
  /** Samakan garis, sudut, & bayangan semua kotak di layar ini dengan gaya tema. */
  const applyStyleToBoxes = () =>
    setLayout((l) => ({
      ...l,
      elements: l.elements.map((e) => {
        if (!e.box) return e;
        const box = { ...e.box, stroke: draft.style.stroke, stroke_color: draft.style.stroke_color, shadow: draft.style.shadow ? { ...draft.style.shadow } : null };
        if (e.box.radius !== 999 && e.type !== "shape") box.radius = draft.style.radius;
        if (e.type === "button") box.fill = draft.style.button_color;
        return { ...e, box, ...(e.type === "button" ? { color: draft.style.button_text } : {}) };
      }),
    }));

  const ctx = { assets, style: draft.style };
  const tabs = [
    { key: "tambah", label: "Tambah", icon: Plus },
    { key: "lapisan", label: "Lapisan", icon: Layers },
    { key: "latar", label: "Latar", icon: ImagePlus },
    { key: "gaya", label: "Gaya", icon: Paintbrush },
    { key: "info", label: "Info", icon: Type },
  ] as const;
  const selBox = selEls.length > 1 ? bounds(selEls) : null;

  return (
    <div className="flex flex-col gap-3 lg:fixed lg:inset-0 lg:z-40 lg:bg-canvas lg:p-3">
      <Dialog open={ask !== null} onClose={() => setAsk(null)} title={ask === "leave" ? "Keluar tanpa menyimpan?" : "Ganti susunan portrait?"}>
        <p className="text-sm">
          {ask === "leave"
            ? isNew
              ? "Tema baru ini belum masuk daftar tema. Drafnya tetap tersimpan di browser ini dan bisa dilanjutkan lewat tombol Tema baru."
              : "Perubahan di tema ini belum disimpan dan akan hilang."
            : `Susunan portrait yang sudah kamu atur diganti dengan susunan otomatis dari landscape. Bisa diurungkan (${MOD}Z).`}
        </p>
        <DialogFooter>
          <Button type="button" onClick={() => setAsk(null)}>
            Batal
          </Button>
          <Button
            type="button"
            tone={ask === "leave" ? "pink" : "blue"}
            onClick={() => {
              const a = ask;
              setAsk(null);
              if (a === "leave") router.push(backHref);
              else applyAutoPortrait();
            }}
          >
            {ask === "leave" ? "Keluar" : "Ganti"}
          </Button>
        </DialogFooter>
      </Dialog>
      <Dialog open={keys} onClose={() => setKeys(false)} title="Pintasan keyboard">
        <ShortcutList />
      </Dialog>
      <Dialog open={restore !== null} onClose={() => setRestore(null)} title="Lanjutkan draf?">
        <p className="text-sm">Ada tema baru yang belum disimpan dari sebelumnya{restore ? ` ("${restore.draft.name}")` : ""}. Lanjutkan, atau mulai dari kanvas kosong?</p>
        <DialogFooter>
          <Button
            type="button"
            onClick={() => {
              try {
                localStorage.removeItem(draftKey(role));
              } catch {
                // abaikan
              }
              setRestore(null);
            }}
          >
            Mulai baru
          </Button>
          <Button
            type="button"
            tone="blue"
            onClick={() => {
              if (restore) {
                setDraft(restore.draft);
                setAssets((a) => ({ ...a, ...restore.assets }));
              }
              setRestore(null);
            }}
          >
            Lanjutkan draf
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Bar atas */}
      <header className="flex flex-wrap items-center gap-2 rounded-xl border border-edge bg-surface px-3 py-2 shadow-card">
        <Link
          href={backHref}
          onClick={(e) => {
            if (dirty) {
              e.preventDefault();
              setAsk("leave");
            }
          }}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm text-subtle hover:bg-canvas hover:text-fg"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          Tema
        </Link>
        <input
          value={draft.name}
          maxLength={40}
          onChange={(e) => apply((d) => ({ ...d, name: e.target.value }))}
          aria-label="Nama tema"
          className="h-8 w-44 min-w-0 rounded-lg border border-transparent px-2 text-sm font-semibold outline-none hover:border-edge focus:border-primary"
        />
        <span
          title={lacks.length ? `Kurang: ${lacks.join(", ")}` : "Aset wajib lengkap"}
          className={cn("inline-flex h-6 items-center gap-1 rounded-full px-2 text-[11px] font-medium ring-1 ring-inset", lacks.length ? "bg-warning-soft text-warning ring-warning/20" : "bg-success-soft text-success ring-success/20")}
        >
          {lacks.length ? <CircleAlert className="size-3.5" strokeWidth={2} /> : <Check className="size-3.5" strokeWidth={2.5} />}
          {isNew ? "Belum disimpan · " : ""}
          {lacks.length ? "Draf" : "Siap dipakai"}
        </span>
        <div className="mx-auto flex flex-wrap items-center gap-2">
          <Seg
            label="Orientasi layar"
            value={o}
            onChange={(v) => {
              setO(v);
              setSel([]);
            }}
            options={[
              { value: "landscape", label: <><Monitor className="size-3.5" />Landscape</>, title: "Landscape (1)" },
              { value: "portrait", label: <><Smartphone className="size-3.5" />Portrait{draft.attract.portrait === null && <span className="text-[10px] text-subtle">(otomatis)</span>}</>, title: "Portrait (2)" },
            ]}
          />
          <Seg
            label="Pratinjau mode booth"
            value={preview.mode}
            onChange={(mode) => setPreview((p) => ({ ...p, mode }))}
            options={[
              { value: "kiosk", label: "Kiosk", title: "Tamu bayar — tampil harga" },
              { value: "event", label: "Event", title: "Gratis untuk tamu acara — tampil nama acara" },
            ]}
          />
          <label className="inline-flex items-center gap-1.5 text-xs text-subtle">
            <Switch checked={preview.gif} onChange={(gif) => setPreview((p) => ({ ...p, gif }))} label="Pratinjau GIF aktif" />
            GIF aktif
          </label>
        </div>
        <IconBtn label={`Urungkan (${MOD}Z)`} onClick={undo} disabled={hv.past === 0}>
          <Undo2 className="size-4" strokeWidth={2} />
        </IconBtn>
        <IconBtn label={`Ulangi (${MOD}⇧Z)`} onClick={redo} disabled={hv.future === 0}>
          <Redo2 className="size-4" strokeWidth={2} />
        </IconBtn>
        <IconBtn label="Pintasan keyboard (?)" onClick={() => setKeys(true)}>
          <Keyboard className="size-4" strokeWidth={2} />
        </IconBtn>
        <button
          type="button"
          onClick={() => void doSave()}
          disabled={busy === "save" || (!dirty && !isNew)}
          className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-medium text-white shadow-card hover:bg-primary-hover disabled:opacity-50"
        >
          {busy === "save" && <Loader2 className="size-4 animate-spin" />}
          {dirty || isNew ? (lacks.length ? "Simpan draf" : "Simpan") : "Tersimpan"}
        </button>
      </header>

      {msg && (
        <div role={msg.ok ? "status" : "alert"} className={cn("flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-sm", msg.ok ? "border-success/20 bg-success-soft text-success" : "border-danger/20 bg-danger-soft text-danger")}>
          <div>
            <p className="font-medium">{msg.text}</p>
            {msg.list && (
              <ul className="mt-1 list-disc pl-5 text-xs">
                {msg.list.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" onClick={() => setMsg(null)} className="text-xs underline">
            Tutup
          </button>
        </div>
      )}

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[280px_minmax(0,1fr)_300px]">
        {/* Sidebar kiri */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-edge bg-surface shadow-card">
          <nav className="grid grid-cols-5 border-b border-edge">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                aria-pressed={tab === t.key}
                className={cn("flex flex-col items-center gap-1 py-2 text-[11px] font-medium", tab === t.key ? "text-primary" : "text-subtle hover:text-fg")}
              >
                <t.icon className="size-4" strokeWidth={2} />
                {t.label}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {tab === "tambah" && (
              <>
                <Section title="Aset sistem">
                  <p className="text-xs text-subtle">Terhubung ke cara kerja booth. Bentuk & letaknya bebas; isinya diatur aplikasi.</p>
                  <ul className="flex flex-col gap-1.5">
                    {SYSTEM_ASSETS.map((a) => {
                      const n = a.bind === "start" ? status.start : a.bind === "consent" ? status.consent : layout.elements.filter((e) => e.bind === a.bind).length;
                      const ok = n > 0;
                      return (
                        <li key={a.bind} className="flex items-center gap-2 rounded-lg px-2 py-1.5 ring-1 ring-inset ring-edge">
                          <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full", ok ? "bg-success-soft text-success" : a.required ? "bg-warning-soft text-warning" : "bg-canvas text-subtle")}>
                            {ok ? <Check className="size-3.5" strokeWidth={2.5} /> : a.required ? <CircleAlert className="size-3.5" strokeWidth={2} /> : <Plug className="size-3" strokeWidth={2} />}
                          </span>
                          <span className="min-w-0 flex-1" title={a.hint}>
                            <span className="block truncate text-sm font-medium">{a.label}</span>
                            <span className="block truncate text-[11px] text-subtle">{a.required ? (ok ? "Terpasang" : "Wajib") : n ? `${n} terpasang` : "Opsional"}</span>
                          </span>
                          <button type="button" onClick={() => addSystem(a.bind)} className="h-7 shrink-0 rounded-md px-2 text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
                            {a.required && ok ? "Pilih" : "Pasang"}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </Section>
                <Section title="Tulisan">
                  <div className="flex flex-col gap-1.5">
                    {(
                      [
                        ["judul", "Judul besar", "@display", 22],
                        ["sub", "Subjudul", "@body", 15],
                        ["kecil", "Teks kecil", "@body", 12],
                        ["pil", "Label pil", "@heading", 12],
                      ] as const
                    ).map(([k2, label, font, size]) => (
                      <button key={k2} type="button" onClick={() => addText(k2)} className="rounded-lg px-3 py-2 text-left ring-1 ring-inset ring-edge hover:bg-canvas" style={{ fontFamily: fontFamily(font, draft.style), fontSize: size }}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-subtle">
                    Tulis <code className="rounded bg-canvas px-1">{"{event}"}</code> untuk nama acara atau <code className="rounded bg-canvas px-1">{"{price}"}</code> untuk harga mulai.
                  </p>
                </Section>
                <Section title="Stiker">
                  <div className="grid grid-cols-5 gap-1.5">
                    {SHAPES.map((s) => (
                      <button
                        key={s.shape}
                        type="button"
                        title={s.label}
                        aria-label={`Tambah stiker ${s.label}`}
                        onClick={() => add(newElement("shape", o, draft.style, ink, { shape: s.shape, box: styleBox(draft.style, s.fill, { radius: s.shape === "rect" ? draft.style.radius : 0 }) }))}
                        className="flex aspect-square items-center justify-center rounded-lg ring-1 ring-inset ring-edge hover:bg-canvas"
                      >
                        <s.icon className="size-5" strokeWidth={2} />
                      </button>
                    ))}
                  </div>
                </Section>
                <Section title="Gambar & hiasan">
                  <input ref={fileEl} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => void upload(e.target.files?.[0], "element").finally(() => (e.target.value = ""))} />
                  <button type="button" onClick={() => fileEl.current?.click()} disabled={busy === "upload"} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas disabled:opacity-50">
                    {busy === "upload" ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" strokeWidth={2} />}
                    Unggah gambar / logo
                  </button>
                  <p className="text-xs text-subtle">PNG (boleh transparan) atau JPG, maks. 4 MB.</p>
                </Section>
                <Section title="Contoh foto">
                  <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
                    Isi foto
                    <div className="flex flex-wrap gap-1">
                      {STRIP_PHOTOS.filter((p) => p.value !== "image").map((p) => (
                        <button key={p.value} type="button" aria-pressed={addPhoto === p.value} onClick={() => setAddPhoto(p.value)} className={cn("h-7 rounded-full px-2.5 text-xs font-medium ring-1 ring-inset", addPhoto === p.value ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong hover:text-fg")}>
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {STRIP_MODELS.map((m) => (
                      <button key={m.key} type="button" title={`Tambah ${m.label}`} onClick={() => add(...stripElements(m, o, ink, addPhoto))} className="flex flex-col items-center gap-1 rounded-lg p-1.5 ring-1 ring-inset ring-edge hover:bg-canvas">
                        <StripThumb model={m} photo={addPhoto} ink={ink} />
                        <span className="text-center text-[10px] font-medium leading-tight text-subtle">{m.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-subtle">Mau pakai foto sendiri? Tambahkan dulu, lalu pilih &quot;Foto sendiri&quot; di panel kanan.</p>
                </Section>
              </>
            )}

            {tab === "lapisan" && (
              <Section title={`Lapisan (${layout.elements.length})`}>
                <p className="text-xs text-subtle">Paling atas = paling depan. Shift + klik untuk memilih beberapa.</p>
                {layout.elements.length === 0 && <p className="text-sm text-subtle">Kanvas masih kosong.</p>}
                <ul className="flex flex-col gap-0.5">
                  {[...layout.elements].reverse().map((e) => {
                    const on = sel.includes(e.id);
                    const hid = hidden.has(e.id);
                    return (
                      <li key={e.id} onMouseEnter={() => setHover(e.id)} onMouseLeave={() => setHover((h) => (h === e.id ? null : h))} className={cn("flex items-center gap-1 rounded-lg pr-1", on ? "bg-primary-soft" : "hover:bg-canvas")}>
                        <button
                          type="button"
                          onClick={(ev) => setSel(ev.shiftKey ? (on ? sel.filter((x) => x !== e.id) : [...sel, e.id]) : [e.id])}
                          className={cn("flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left text-sm", on && "text-primary", (!isVisible(e, preview) || hid) && "opacity-50")}
                        >
                          <span className="min-w-0 flex-1 truncate">{layerName(e)}</span>
                          {e.bind && <Plug className="size-3.5 shrink-0 text-primary" strokeWidth={2} aria-label={`Aset sistem: ${BIND_LABEL[e.bind]}`} />}
                          <span className="shrink-0 text-[10px] uppercase text-subtle">{TYPE_LABEL[e.type].split(" ")[0]}</span>
                        </button>
                        <button type="button" title={e.locked ? "Buka kunci" : "Kunci"} aria-label={e.locked ? "Buka kunci" : "Kunci"} onClick={() => patchEl(e.id, { locked: e.locked ? undefined : true })} className={cn("rounded p-1", e.locked ? "text-fg" : "text-subtle/50 hover:text-fg")}>
                          {e.locked ? <Lock className="size-3.5" strokeWidth={2} /> : <LockOpen className="size-3.5" strokeWidth={2} />}
                        </button>
                        <button type="button" title={hid ? "Tampilkan di editor" : "Sembunyikan di editor"} aria-label={hid ? "Tampilkan" : "Sembunyikan"} onClick={() => toggleHidden([e.id])} className={cn("rounded p-1", hid ? "text-fg" : "text-subtle/50 hover:text-fg")}>
                          {hid ? <EyeOff className="size-3.5" strokeWidth={2} /> : <Eye className="size-3.5" strokeWidth={2} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Section>
            )}

            {tab === "latar" && (
              <Section title={`Latar ${o}`}>
                <ColorInput label="Warna latar" value={layout.background.color} onChange={(color) => setLayout((l) => ({ ...l, background: { ...l.background, color } }))} />
                <input ref={bgFileEl} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => void upload(e.target.files?.[0], "background").finally(() => (e.target.value = ""))} />
                {layout.background.image && assets[layout.background.image] ? (
                  <div className="flex flex-col gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={assets[layout.background.image]} alt="Gambar latar" className="aspect-video w-full rounded-lg object-cover ring-1 ring-edge" />
                    <Seg
                      label="Cara gambar latar mengisi layar"
                      value={layout.background.fit}
                      onChange={(f2) => setLayout((l) => ({ ...l, background: { ...l.background, fit: f2 } }))}
                      options={[
                        { value: "cover", label: "Penuh (terpotong)" },
                        { value: "contain", label: "Utuh" },
                      ]}
                    />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => bgFileEl.current?.click()} className="h-8 flex-1 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
                        Ganti gambar
                      </button>
                      <button type="button" onClick={() => setLayout((l) => ({ ...l, background: { ...l.background, image: null } }))} className="h-8 flex-1 rounded-lg text-xs font-medium text-danger ring-1 ring-inset ring-danger/30 hover:bg-danger-soft">
                        Hapus gambar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => bgFileEl.current?.click()} disabled={busy === "upload"} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas disabled:opacity-50">
                    {busy === "upload" ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" strokeWidth={2} />}
                    Pakai gambar latar
                  </button>
                )}
                <p className="text-xs text-subtle">
                  Ukuran ideal {C.w}×{C.h} px. Latar ini hanya untuk Layar tunggu {o}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const other: Orientation = o === "landscape" ? "portrait" : "landscape";
                    apply((d) => ({ ...d, attract: { ...d.attract, [other]: { ...layoutOf(d, other), background: { ...layoutOf(d, o).background } } } }));
                  }}
                  className="h-8 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas"
                >
                  Samakan latar {o === "landscape" ? "portrait" : "landscape"}
                </button>
              </Section>
            )}

            {tab === "gaya" && (
              <>
                <Section title="Font tema">
                  <p className="text-xs text-subtle">
                    Tulisan di kanvas yang fontnya <b className="text-fg">ikut tema</b> langsung berubah saat font di sini diganti. Font ini juga dipakai layar booth lainnya.
                  </p>
                  {FONT_TOKENS.map((t) => (
                    <FontPicker key={t.key} label={t.label} value={draft.style[t.key]} onChange={(v) => setStyle({ [t.key]: v })} />
                  ))}
                </Section>
                <Section title="Layar booth lainnya">
                  <p className="text-xs text-subtle">
                    Layar tunggu disusun bebas di kanvas. Layar lain (pilih bingkai, hitung mundur, hasil, dll.) susunannya tetap, tapi memakai warna & bentuk di bawah, dan <b className="text-fg">gambar latar Layar tunggu ikut dipakai</b> (dengan lapisan tipis warna latar). Contohnya:
                  </p>
                  <StylePreview
                    colors={draft.colors}
                    style={draft.style}
                    image={layout.background.image ? assets[layout.background.image] : undefined}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <ColorInput label={layout.background.image ? "Latar layar (lapisan di atas gambar)" : "Latar layar"} value={draft.colors.background} onChange={(background) => setColors({ background })} />
                    <ColorInput label="Kotak pilihan" value={draft.colors.surface} onChange={(surface) => setColors({ surface })} />
                    <ColorInput label="Sorotan (terpilih)" value={draft.colors.primary} onChange={(primary) => setColors({ primary })} />
                    <ColorInput label="Tulisan" value={draft.colors.ink} onChange={(ink2) => setColors({ ink: ink2 })} />
                    <ColorInput label="Tombol" value={draft.style.button_color} onChange={(button_color) => setStyle({ button_color })} />
                    <ColorInput label="Tulisan tombol" value={draft.style.button_text} onChange={(button_text) => setStyle({ button_text })} />
                  </div>
                  <Range label="Sudut kotak & tombol" value={draft.style.radius} min={0} max={60} onChange={(radius) => setStyle({ radius })} unit=" px" />
                  <div className="grid grid-cols-2 items-start gap-3">
                    <Range label="Garis tepi" value={draft.style.stroke} min={0} max={12} onChange={(stroke) => setStyle({ stroke })} unit=" px" />
                    <ColorInput label="Warna garis" value={draft.style.stroke_color} onChange={(stroke_color) => setStyle({ stroke_color })} />
                  </div>
                  <ShadowControl label="Bayangan kotak & tombol" value={draft.style.shadow} onChange={(shadow) => setStyle({ shadow })} fallback={ink} />
                </Section>
                <Section title="Samakan Layar tunggu">
                  <p className="text-xs text-subtle">Ubah semua kotak & tombol di Layar tunggu {o} supaya sudut, garis, bayangan, dan warna tombolnya sama dengan gaya di atas. Bisa diurungkan.</p>
                  <button type="button" onClick={applyStyleToBoxes} className="h-8 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
                    Samakan kotak & tombol ({o})
                  </button>
                </Section>
              </>
            )}

            {tab === "info" && (
              <Section title="Info tema">
                <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
                  Keterangan
                  <textarea
                    value={draft.description}
                    maxLength={160}
                    rows={3}
                    onChange={(e) => apply((d) => ({ ...d, description: e.target.value }))}
                    className="rounded-lg border border-edge-strong bg-surface px-2.5 py-2 text-sm font-normal text-fg shadow-card outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
                  />
                </label>
                <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
                  Kategori frame &quot;sesuai tema&quot;
                  <CategoryChips categories={categories} value={draft.category_ids} onChange={(category_ids) => apply((d) => ({ ...d, category_ids }))} name="category_ids" />
                </div>
                {role === "admin" && !isNew && (
                  <label className="flex items-center justify-between gap-2 text-sm">
                    Tampil ke pemilik booth
                    <Switch checked={draft.active} onChange={(active) => apply((d) => ({ ...d, active }))} label="Tampil ke pemilik booth" />
                  </label>
                )}
                {role === "admin" && isNew && <p className="text-xs text-subtle">Tema baru disimpan dalam keadaan tersembunyi dari pemilik; aktifkan setelah selesai.</p>}
              </Section>
            )}
          </div>
        </aside>

        {/* Kanvas */}
        <main className="flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-xl border border-edge bg-canvas shadow-card">
          {o === "portrait" && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge bg-surface px-3 py-2 text-xs">
              <span className="text-subtle">{auto ? "Portrait disusun otomatis dari landscape. Geser atau ubah apa pun untuk mulai mengatur sendiri." : "Portrait diatur sendiri."}</span>
              <span className="flex gap-2">
                <button type="button" onClick={() => (auto ? applyAutoPortrait() : setAsk("portrait"))} className="inline-flex h-7 items-center gap-1.5 rounded-md bg-primary px-2.5 font-medium text-white hover:bg-primary-hover">
                  <Wand2 className="size-3.5" strokeWidth={2} />
                  Pakai susunan landscape
                </button>
                {!auto && (
                  <button
                    type="button"
                    onClick={() => {
                      apply((d) => ({ ...d, attract: { ...d.attract, portrait: null } }));
                      setSel([]);
                    }}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas"
                    title="Portrait selalu mengikuti landscape secara otomatis"
                  >
                    <RotateCcw className="size-3.5" strokeWidth={2} />
                    Ikuti otomatis
                  </button>
                )}
              </span>
            </div>
          )}
          <div ref={wrap} className="relative min-h-0 flex-1 overflow-auto">
            {fit > 0 && (
              <div className="flex min-h-full min-w-full items-center justify-center p-6" style={{ width: zoom > 1 ? C.w * k + 48 : undefined, height: zoom > 1 ? C.h * k + 48 : undefined }}>
                <div style={{ width: C.w * k, height: C.h * k }} className="relative shrink-0 shadow-pop">
                  <div
                    ref={stage}
                    className={cn("absolute left-0 top-0 origin-top-left touch-none select-none", boothFonts)}
                    style={{ width: C.w, height: C.h, transform: `scale(${k})` }}
                    onPointerDown={onStageDown}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                  >
                    <LayoutLayer layout={{ ...layout, elements: [] }} ctx={ctx} preview={preview} o={o} />
                    {layout.elements.length === 0 && (
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 px-24 text-center" style={{ color: ink, fontFamily: "var(--font-grotesk)" }}>
                        <span style={{ fontSize: 44, fontWeight: 700 }}>Kanvas kosong</span>
                        <span style={{ fontSize: 22, opacity: 0.7 }}>Mulai dari panel kiri: pasang Tombol MULAI & Teks persetujuan, lalu tambah tulisan, stiker, dan gambar.</span>
                      </div>
                    )}
                    {layout.elements.map((e) => {
                      const vis = isVisible(e, preview) && !hidden.has(e.id);
                      return (
                        <div
                          key={e.id}
                          className={cn("absolute", !vis ? "pointer-events-none opacity-0" : e.locked ? "cursor-default" : "cursor-move")}
                          style={elementStyle(e)}
                          onPointerDown={(ev) => onElementDown(ev, e)}
                          onPointerEnter={() => setHover(e.id)}
                          onPointerLeave={() => setHover((h) => (h === e.id ? null : h))}
                          onDoubleClick={() => {
                            setSel([e.id]);
                            setTimeout(() => document.getElementById("theme-el-text")?.focus(), 0);
                          }}
                        >
                          <ElementBody e={e} ctx={ctx} />
                        </div>
                      );
                    })}
                    {/* Garis bantu magnet */}
                    {guides.map((g, i) => (
                      <div key={i} aria-hidden className="pointer-events-none absolute bg-[#FF2D7A]" style={g.axis === "x" ? { left: g.at, top: 0, width: 1 / k, height: C.h } : { top: g.at, left: 0, height: 1 / k, width: C.w }} />
                    ))}
                    {/* Kotak seleksi seret */}
                    {marquee && <div aria-hidden className="pointer-events-none absolute border-primary bg-primary/10" style={{ left: marquee.x, top: marquee.y, width: marquee.w, height: marquee.h, borderWidth: 1 / k }} />}
                    {/* Sorot elemen di bawah kursor (bukan yang sedang dipilih) */}
                    {(() => {
                      const h = hover && !sel.includes(hover) ? layout.elements.find((x) => x.id === hover) : undefined;
                      if (!h || marquee) return null;
                      const shown = isVisible(h, preview) && !hidden.has(h.id);
                      return (
                        <div aria-hidden className="pointer-events-none absolute" style={{ ...elementStyle(h), opacity: 1 }}>
                          <div className={cn("absolute inset-0 outline outline-primary", !shown && "outline-dashed")} style={{ outlineWidth: 2 / k, background: "rgba(61,123,255,0.08)" }} />
                          <span className="absolute left-0 whitespace-nowrap rounded bg-primary font-sans text-white" style={{ bottom: "100%", marginBottom: 4 / k, fontSize: 11 / k, lineHeight: 1.4, padding: `${1 / k}px ${5 / k}px`, transform: `rotate(${-(h.rotation ?? 0)}deg)`, transformOrigin: "bottom left" }}>
                            {layerName(h)}
                            {!shown && " · tersembunyi"}
                          </span>
                        </div>
                      );
                    })()}
                    {/* Pilihan banyak */}
                    {selEls.length > 1 && selEls.map((e) => <div key={e.id} aria-hidden className="pointer-events-none absolute outline-dashed outline-primary" style={{ ...elementStyle(e), opacity: 1, outlineWidth: 1.5 / k }} />)}
                    {selBox && <div aria-hidden className="pointer-events-none absolute border-primary" style={{ left: selBox.x, top: selBox.y, width: selBox.w, height: selBox.h, borderWidth: 2 / k }} />}
                    {/* Bingkai pilihan + pegangan */}
                    {el && isVisible(el, preview) && !hidden.has(el.id) && (
                      <div className="pointer-events-none absolute" style={{ ...elementStyle(el), opacity: 1 }}>
                        <div className="absolute inset-0 outline-dashed outline-primary" style={{ outlineWidth: 2 / k }} />
                        {el.locked ? (
                          <span className="absolute right-0 top-0 flex items-center justify-center rounded-full bg-white text-fg ring-2 ring-primary" style={{ width: 28 / k, height: 28 / k, transform: "translate(50%, -50%)" }}>
                            <Lock style={{ width: 14 / k, height: 14 / k }} strokeWidth={2} />
                          </span>
                        ) : (
                          <>
                            {HANDLES.map(([sx, sy]) => (
                              <span
                                key={`${sx},${sy}`}
                                className="pointer-events-auto absolute rounded-sm border-primary bg-white"
                                style={{
                                  width: 12 / k,
                                  height: 12 / k,
                                  borderWidth: 2 / k,
                                  left: `calc(${(sx + 1) * 50}% - ${6 / k}px)`,
                                  top: `calc(${(sy + 1) * 50}% - ${6 / k}px)`,
                                  cursor: sx === 0 ? "ns-resize" : sy === 0 ? "ew-resize" : sx === sy ? "nwse-resize" : "nesw-resize",
                                }}
                                onPointerDown={(ev) => {
                                  capture(ev);
                                  record();
                                  const p = toCanvas(ev);
                                  drag.current = { kind: "resize", id: el.id, px: p.x, py: p.y, orig: el, sx, sy, prop: el.type === "image" || el.type === "shape" || el.type === "strip" };
                                }}
                              />
                            ))}
                            <span
                              className="pointer-events-auto absolute left-1/2 cursor-grab rounded-full border-primary bg-white"
                              style={{ width: 16 / k, height: 16 / k, borderWidth: 2 / k, top: -36 / k, marginLeft: -8 / k }}
                              title="Putar (tahan Alt = tanpa magnet 15°)"
                              onPointerDown={(ev) => {
                                capture(ev);
                                record();
                                drag.current = { kind: "rotate", id: el.id, orig: el };
                              }}
                            />
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
          <footer className="flex items-center gap-2 border-t border-edge bg-surface px-3 py-1.5 text-[11px] text-subtle">
            <span className="min-w-0 flex-1 truncate">Seret = pindah · Shift + klik / seret area kosong = pilih banyak · Alt = tanpa magnet · ? = semua pintasan</span>
            <IconBtn label={`Perkecil (${MOD}−)`} onClick={() => setZoom((z) => zoomBy(z, -0.25))}>
              <Minus className="size-3.5" strokeWidth={2} />
            </IconBtn>
            <button type="button" onClick={() => setZoom(1)} title={`Pas layar (${MOD}0)`} className="w-12 rounded px-1 text-center tabular-nums text-fg hover:bg-canvas">
              {Math.round(k * 100)}%
            </button>
            <IconBtn label={`Perbesar (${MOD}+)`} onClick={() => setZoom((z) => zoomBy(z, 0.25))}>
              <Plus className="size-3.5" strokeWidth={2} />
            </IconBtn>
          </footer>
        </main>

        {/* Panel kanan */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-edge bg-surface shadow-card">
          <div className="min-h-0 flex-1 overflow-y-auto">
            {selEls.length > 1 ? (
              <MultiPanel
                count={selEls.length}
                onAlign={align}
                onDistribute={distribute}
                onDuplicate={() => duplicate(sel)}
                onDelete={() => remove(sel)}
                onOrder={(to) => reorder(sel, to)}
                locked={selEls.every((e) => e.locked)}
                onLock={(v) => patchEls(sel, { locked: v || undefined })}
              />
            ) : el ? (
              <ElementPanel
                e={el}
                ink={ink}
                style={draft.style}
                patch={(p) => patchEl(el.id, p)}
                onDelete={() => remove([el.id])}
                onDuplicate={isSystemOnly(el) ? undefined : () => duplicate([el.id])}
                onOrder={(to) => reorder([el.id], to)}
                onAlign={align}
                onReplaceImage={() => fileEl.current?.click()}
                assets={assets}
                onUpload={uploadImage}
              />
            ) : (
              <Section title="Belum ada yang dipilih">
                <p className="text-sm text-subtle">Klik benda di layar untuk mengubahnya, atau tambah aset sistem, tulisan, stiker, dan gambar dari panel kiri.</p>
                {lacks.length > 0 && (
                  <div className="rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning">
                    <p className="font-semibold">Belum bisa dipakai booth. Kurang:</p>
                    <ul className="mt-1 list-disc pl-4">
                      {lacks.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className="flex list-disc flex-col gap-1.5 pl-4 text-xs text-subtle">
                  <li>Tombol MULAI dan teks persetujuan wajib ada di tiap orientasi; letaknya bebas.</li>
                  <li>Pratinjau Kiosk/Event dan GIF di atas menunjukkan benda yang hanya tampil di mode tertentu.</li>
                  <li>Portrait bisa dibuat otomatis dari landscape lalu dipaskan.</li>
                </ul>
                <button type="button" onClick={() => setKeys(true)} className="inline-flex h-8 items-center justify-center gap-2 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
                  <Keyboard className="size-4" strokeWidth={2} />
                  Lihat pintasan keyboard
                </button>
              </Section>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function AlignRow({ onAlign, label }: { onAlign: (h: AlignHow) => void; label: string }) {
  const items: [AlignHow, string, typeof AlignStartVertical][] = [
    ["left", "Rata kiri (Alt+A)", AlignStartVertical],
    ["hcenter", "Tengah mendatar (Alt+H)", AlignCenterVertical],
    ["right", "Rata kanan (Alt+D)", AlignEndVertical],
    ["top", "Rata atas (Alt+W)", AlignStartHorizontal],
    ["vcenter", "Tengah tegak (Alt+V)", AlignCenterHorizontal],
    ["bottom", "Rata bawah (Alt+S)", AlignEndHorizontal],
  ];
  return (
    <div className="flex flex-col gap-1 text-xs font-medium text-subtle">
      {label}
      <div className="flex flex-wrap gap-0.5">
        {items.map(([h, t, I]) => (
          <IconBtn key={h} label={t} onClick={() => onAlign(h)}>
            <I className="size-4" strokeWidth={2} />
          </IconBtn>
        ))}
      </div>
    </div>
  );
}

function OrderRow({ onOrder }: { onOrder: (to: "up" | "down" | "front" | "back") => void }) {
  return (
    <div className="flex flex-wrap gap-0.5">
      <IconBtn label={`Paling depan (${MOD}⇧])`} onClick={() => onOrder("front")}>
        <BringToFront className="size-4" strokeWidth={2} />
      </IconBtn>
      <IconBtn label={`Maju satu (${MOD}])`} onClick={() => onOrder("up")}>
        <ArrowUp className="size-4" strokeWidth={2} />
      </IconBtn>
      <IconBtn label={`Mundur satu (${MOD}[)`} onClick={() => onOrder("down")}>
        <ArrowDown className="size-4" strokeWidth={2} />
      </IconBtn>
      <IconBtn label={`Paling belakang (${MOD}⇧[)`} onClick={() => onOrder("back")}>
        <SendToBack className="size-4" strokeWidth={2} />
      </IconBtn>
    </div>
  );
}

function MultiPanel({
  count,
  onAlign,
  onDistribute,
  onDuplicate,
  onDelete,
  onOrder,
  locked,
  onLock,
}: {
  count: number;
  onAlign: (h: AlignHow) => void;
  onDistribute: (axis: "x" | "y") => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onOrder: (to: "up" | "down" | "front" | "back") => void;
  locked: boolean;
  onLock: (v: boolean) => void;
}) {
  return (
    <Section
      title={`${count} elemen dipilih`}
      action={
        <span className="flex">
          <IconBtn label={`Gandakan (${MOD}D)`} onClick={onDuplicate}>
            <Copy className="size-4" strokeWidth={2} />
          </IconBtn>
          <IconBtn label={locked ? `Buka kunci (${MOD}L)` : `Kunci (${MOD}L)`} onClick={() => onLock(!locked)}>
            {locked ? <Lock className="size-4" strokeWidth={2} /> : <LockOpen className="size-4" strokeWidth={2} />}
          </IconBtn>
          <IconBtn label="Hapus (Del)" onClick={onDelete}>
            <Trash2 className="size-4 text-danger" strokeWidth={2} />
          </IconBtn>
        </span>
      }
    >
      <AlignRow onAlign={onAlign} label="Rata (terhadap kotak pilihan)" />
      <div className="flex flex-col gap-1 text-xs font-medium text-subtle">
        Bagi jarak sama (min. 3)
        <div className="flex gap-0.5">
          <IconBtn label="Jarak mendatar sama" onClick={() => onDistribute("x")} disabled={count < 3}>
            <AlignHorizontalSpaceAround className="size-4" strokeWidth={2} />
          </IconBtn>
          <IconBtn label="Jarak tegak sama" onClick={() => onDistribute("y")} disabled={count < 3}>
            <AlignVerticalSpaceAround className="size-4" strokeWidth={2} />
          </IconBtn>
        </div>
      </div>
      <div className="flex flex-col gap-1 text-xs font-medium text-subtle">
        Lapisan
        <OrderRow onOrder={onOrder} />
      </div>
    </Section>
  );
}

function ElementPanel({
  e,
  ink,
  style,
  patch,
  onDelete,
  onDuplicate,
  onOrder,
  onAlign,
  onReplaceImage,
  assets,
  onUpload,
}: {
  assets: Record<string, string>;
  onUpload: (f: File | undefined) => Promise<{ id: string } | null>;
  e: ThemeElement;
  ink: string;
  style: ThemeStyle;
  patch: (p: Partial<ThemeElement>) => void;
  onDelete: () => void;
  onDuplicate?: () => void;
  onOrder: (to: "up" | "down" | "front" | "back") => void;
  onAlign: (h: AlignHow) => void;
  onReplaceImage: () => void;
}) {
  const textual = e.type === "text" || e.type === "button" || e.type === "consent" || (e.type === "shape" && !!e.text);
  const boxable = e.type === "text" || e.type === "button" || e.type === "shape" || e.type === "consent";
  return (
    <>
      <Section
        title={TYPE_LABEL[e.type]}
        action={
          <span className="flex">
            {onDuplicate && (
              <IconBtn label={`Gandakan (${MOD}D)`} onClick={onDuplicate}>
                <Copy className="size-4" strokeWidth={2} />
              </IconBtn>
            )}
            <IconBtn label={e.locked ? `Buka kunci (${MOD}L)` : `Kunci (${MOD}L)`} onClick={() => patch({ locked: e.locked ? undefined : true })}>
              {e.locked ? <Lock className="size-4" strokeWidth={2} /> : <LockOpen className="size-4" strokeWidth={2} />}
            </IconBtn>
            <IconBtn label="Hapus (Del)" onClick={onDelete}>
              <Trash2 className="size-4 text-danger" strokeWidth={2} />
            </IconBtn>
          </span>
        }
      >
        {e.bind && (
          <p className="flex items-start gap-1.5 rounded-lg bg-primary-soft px-2.5 py-2 text-xs text-primary">
            <Plug className="mt-px size-3.5 shrink-0" strokeWidth={2} />
            <span>
              Aset sistem: <b>{BIND_LABEL[e.bind]}</b>. {SYSTEM_ASSETS.find((a) => a.bind === e.bind)?.hint}
            </span>
          </p>
        )}
        {(e.type === "text" || e.type === "button" || e.type === "shape") && (
          <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
            Isi tulisan
            <textarea
              id="theme-el-text"
              value={e.text ?? ""}
              maxLength={300}
              rows={e.type === "button" ? 1 : 2}
              onChange={(ev) => patch({ text: ev.target.value })}
              placeholder={e.type === "shape" ? "Kosongkan bila tanpa tulisan" : undefined}
              className="rounded-lg border border-edge-strong bg-surface px-2.5 py-2 text-sm font-normal text-fg shadow-card outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
            />
          </label>
        )}
        {e.type === "consent" && <p className="text-xs text-subtle">Isi teks persetujuan diatur aplikasi (lama simpan foto sesuai pengaturan booth). Letak, huruf, dan kotaknya bebas diatur.</p>}
        {e.type === "image" && (
          <button type="button" onClick={onReplaceImage} className="h-8 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
            Tambah gambar lain
          </button>
        )}
        <div className="flex flex-col gap-1 text-xs font-medium text-subtle">
          Tampil
          <Select label="Tampil" value={e.show} options={SHOW_OPTIONS} onChange={(v) => patch({ show: v as ThemeShow })} />
        </div>
        <Range label="Transparansi" value={Math.round((e.opacity ?? 1) * 100)} min={5} max={100} onChange={(v) => patch({ opacity: v >= 100 ? undefined : v / 100 })} unit="%" />
      </Section>

      {e.type === "button" && (
        <Section title="Ikon tombol">
          <div className="grid grid-cols-4 gap-1.5">
            {ICON_OPTIONS.map((ic) => {
              const I = ic.value ? ICONS[ic.value] : null;
              const on = (e.icon ?? "") === ic.value;
              return (
                <button
                  key={ic.value || "none"}
                  type="button"
                  title={ic.label}
                  aria-label={ic.label}
                  aria-pressed={on}
                  onClick={() => patch({ icon: ic.value })}
                  className={cn("flex h-9 items-center justify-center rounded-lg text-xs ring-1 ring-inset", on ? "bg-primary-soft text-primary ring-primary/40" : "ring-edge hover:bg-canvas")}
                >
                  {I ? <I className="size-4" strokeWidth={2} /> : "—"}
                </button>
              );
            })}
          </div>
          {e.icon && (
            <Seg
              label="Letak ikon"
              value={e.icon_pos ?? "right"}
              onChange={(icon_pos) => patch({ icon_pos })}
              options={[
                { value: "left", label: "Ikon di kiri" },
                { value: "right", label: "Ikon di kanan" },
              ]}
            />
          )}
        </Section>
      )}

      {textual && (
        <Section title="Huruf">
          <FontPicker label="Font" value={e.font ?? "@body"} onChange={(v) => patch({ font: v })} style={style} />
          <div className="grid grid-cols-2 items-start gap-3">
            <Num label="Ukuran" value={e.size ?? 24} min={6} onChange={(size) => patch({ size: Math.min(600, size) })} />
            <ColorInput label="Warna" value={e.color ?? ink} onChange={(color) => patch({ color })} alpha />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Seg
              label="Rata"
              value={e.align ?? "center"}
              onChange={(a) => patch({ align: a })}
              options={[
                { value: "left", label: <AlignLeft className="size-3.5" />, title: "Rata kiri" },
                { value: "center", label: <AlignCenter className="size-3.5" />, title: "Rata tengah" },
                { value: "right", label: <AlignRight className="size-3.5" />, title: "Rata kanan" },
              ]}
            />
            <span className="flex gap-1">
              <button type="button" title="Tebal" aria-pressed={(e.weight ?? 400) >= 700} onClick={() => patch({ weight: (e.weight ?? 400) >= 700 ? 400 : 700 })} className={cn("h-7 w-8 rounded-md text-xs font-bold ring-1 ring-inset", (e.weight ?? 400) >= 700 ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong")}>
                B
              </button>
              <button type="button" title="Miring" aria-pressed={!!e.italic} onClick={() => patch({ italic: e.italic ? undefined : true })} className={cn("h-7 w-8 rounded-md text-xs italic ring-1 ring-inset", e.italic ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong")}>
                I
              </button>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Range label="Jarak huruf" value={e.spacing ?? 0} min={-10} max={40} step={0.5} onChange={(v) => patch({ spacing: v || undefined })} unit=" px" />
            <Range label="Tinggi baris" value={e.line ?? 0} min={0} max={3} step={0.05} onChange={(v) => patch({ line: v >= 0.5 ? v : undefined })} unit={e.line ? "×" : " (oto)"} />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-subtle">
              Garis luar huruf
              <Switch checked={!!e.text_stroke} onChange={(on) => patch({ text_stroke: on ? { width: 4, color: "#FFFFFF" } : null })} label="Garis luar huruf" />
            </div>
            {e.text_stroke && (
              <div className="grid grid-cols-2 items-start gap-3">
                <Range label="Tebal" value={e.text_stroke.width} min={0} max={30} onChange={(width) => patch({ text_stroke: { ...e.text_stroke!, width } })} unit=" px" />
                <ColorInput label="Warna" value={e.text_stroke.color} onChange={(color) => patch({ text_stroke: { ...e.text_stroke!, color } })} alpha />
              </div>
            )}
          </div>
          <ShadowControl label="Bayangan huruf" value={e.text_shadow} onChange={(text_shadow) => patch({ text_shadow })} fallback={ink} />
        </Section>
      )}

      {boxable && (
        <Section
          title={e.type === "shape" ? "Stiker" : e.type === "button" ? "Bentuk tombol" : "Kotak di belakang tulisan"}
          action={
            (e.type === "text" || e.type === "consent") && (
              <Switch checked={!!e.box} onChange={(on) => patch({ box: on ? { fill: "#FFFFFF", stroke: 4, stroke_color: ink, radius: 24, padding: 16, shadow: { x: 6, y: 6, blur: 0, color: ink } } : null })} label="Kotak di belakang tulisan" />
            )
          }
        >
          {e.type === "shape" && (
            <div className="grid grid-cols-5 gap-1.5">
              {SHAPES.map((s) => (
                <button key={s.shape} type="button" title={s.label} aria-pressed={e.shape === s.shape} onClick={() => patch({ shape: s.shape })} className={cn("flex aspect-square items-center justify-center rounded-lg ring-1 ring-inset", e.shape === s.shape ? "bg-primary-soft text-primary ring-primary/40" : "ring-edge hover:bg-canvas")}>
                  <s.icon className="size-4" strokeWidth={2} />
                </button>
              ))}
            </div>
          )}
          {e.box ? <BoxFields box={e.box} onChange={(box) => patch({ box })} pill={e.type !== "shape"} padding={e.type !== "shape"} ink={ink} /> : <p className="text-xs text-subtle">Tanpa kotak.</p>}
          {e.type === "shape" && !e.text && (
            <button type="button" onClick={() => patch({ text: "SERU!", font: "@heading", size: 28, color: ink, align: "center", weight: 400 })} className="h-8 rounded-lg text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
              Tambah tulisan di stiker
            </button>
          )}
        </Section>
      )}

      {e.type === "strip" && (
        <Section title="Contoh foto">
          <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
            Bentuk
            <div className={cn("grid gap-1.5", e.frame === "landscape" ? "grid-cols-4" : "grid-cols-3")}>
              {(
                [
                  ["strip", "Strip"],
                  ["grid", "4R kisi"],
                  // "Mendatar" disembunyikan (jarang dipakai); tetap tampil bila elemen ini masih memakainya.
                  ...(e.frame === "landscape" ? ([["landscape", "Mendatar"]] as const) : []),
                  ["polaroid", "Polaroid"],
                ] as const
              ).map(([f, label]) => (
                <button key={f} type="button" aria-pressed={(e.frame ?? "strip") === f} onClick={() => patch({ frame: f })} className={cn("h-8 rounded-lg text-[11px] font-medium ring-1 ring-inset", (e.frame ?? "strip") === f ? "bg-primary-soft text-primary ring-primary/40" : "text-fg ring-edge hover:bg-canvas")}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          {e.frame !== "polaroid" && (
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-subtle">
              Jumlah foto
              <Seg
                label="Jumlah foto"
                value={String((e.colors ?? []).length || 1)}
                onChange={(v) => {
                  const n = Number(v);
                  const cur = e.colors ?? [];
                  patch({ colors: Array.from({ length: n }, (_, i) => cur[i] ?? SLOT_COLORS[i % SLOT_COLORS.length]) });
                }}
                options={["1", "2", "3", "4"].map((v) => ({ value: v, label: v }))}
              />
            </div>
          )}
          <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
            Isi foto
            <div className="flex flex-wrap gap-1">
              {STRIP_PHOTOS.map((p) => (
                <button key={p.value} type="button" aria-pressed={(e.photo ?? "camera") === p.value} onClick={() => patch({ photo: p.value })} className={cn("h-7 rounded-full px-2.5 text-xs font-medium ring-1 ring-inset", (e.photo ?? "camera") === p.value ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong hover:text-fg")}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          {e.photo === "image" && (
            <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
              Foto contoh (maks. 4, urut kotak)
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: Math.min(4, Math.max(1, (e.images ?? []).length + 1)) }, (_, i) => {
                  const id = e.images?.[i];
                  return (
                    <label key={i} className="relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-canvas ring-1 ring-inset ring-edge-strong hover:ring-primary" title={id ? "Ganti foto" : "Tambah foto"}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {id && assets[id] ? <img src={assets[id]} alt="" className="size-full object-cover" /> : <ImagePlus className="size-4" strokeWidth={2} />}
                      <input
                        type="file"
                        accept="image/png,image/jpeg"
                        className="hidden"
                        onChange={async (ev) => {
                          const a = await onUpload(ev.target.files?.[0]);
                          ev.target.value = "";
                          if (!a) return;
                          const imgs = [...(e.images ?? [])];
                          imgs[i] = a.id;
                          patch({ images: imgs });
                        }}
                      />
                    </label>
                  );
                })}
              </div>
              {(e.images ?? []).length > 0 && (
                <button type="button" onClick={() => patch({ images: undefined })} className="self-start text-xs text-danger underline">
                  Hapus semua foto
                </button>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {(e.colors ?? []).map((c, i) => (
              <ColorInput key={i} label={e.photo === "image" ? `Latar foto ${i + 1}` : `Warna foto ${i + 1}`} value={c} onChange={(v) => patch({ colors: (e.colors ?? []).map((x, j) => (j === i ? v : x)) })} />
            ))}
            <ColorInput label="Garis & siluet" value={e.color ?? ink} onChange={(color) => patch({ color })} />
          </div>
          <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
            Tulisan bawah
            <input value={e.text ?? ""} maxLength={40} onChange={(ev) => patch({ text: ev.target.value })} className="h-9 rounded-lg border border-edge-strong bg-surface px-2.5 text-sm font-normal text-fg shadow-card outline-none focus:border-primary" />
          </label>
        </Section>
      )}

      <Section title="Posisi & ukuran">
        <div className="grid grid-cols-2 gap-3">
          <NumBox label="X" value={e.x} onChange={(x) => patch({ x })} />
          <NumBox label="Y" value={e.y} onChange={(y) => patch({ y })} />
          <NumBox label="Lebar" value={e.w} min={1} onChange={(w) => patch({ w })} />
          <NumBox label="Tinggi" value={e.h} min={1} onChange={(h) => patch({ h })} />
          <NumBox label="Putar (°)" value={e.rotation} min={-360} max={360} onChange={(rotation) => patch({ rotation })} />
        </div>
        <AlignRow onAlign={onAlign} label="Rata terhadap layar" />
        <div className="flex flex-col gap-1 text-xs font-medium text-subtle">
          Lapisan
          <OrderRow onOrder={onOrder} />
        </div>
      </Section>
    </>
  );
}

/** Contoh layar booth lain (mis. Pilih bingkai) memakai warna & bentuk tema — supaya perubahan di tab Gaya terlihat. */
/** Contoh layar lain. [image] = gambar latar Layar tunggu (dipakai juga di layar lain, dengan lapisan 35 % warna latar). */
function StylePreview({ colors, style, image }: { colors: ThemeColors; style: ThemeStyle; image?: string }) {
  const box = (fill: string): React.CSSProperties => ({
    background: fill,
    borderRadius: style.radius * 0.5,
    border: style.stroke ? `${Math.max(1, style.stroke * 0.5)}px solid ${style.stroke_color}` : undefined,
    boxShadow: style.shadow ? `${style.shadow.x * 0.5}px ${style.shadow.y * 0.5}px ${style.shadow.blur * 0.5}px ${style.shadow.color}` : undefined,
  });
  return (
    <div
      aria-hidden
      className={cn(boothFonts, "flex flex-col gap-2 rounded-lg bg-cover bg-center p-3 ring-1 ring-inset ring-edge")}
      style={{
        backgroundColor: colors.background,
        // Sama dengan aplikasi: gambar latar + lapisan 35 % warna latar agar kotak & tulisan terbaca.
        backgroundImage: image ? `linear-gradient(${colors.background}59, ${colors.background}59), url("${image}")` : undefined,
        color: colors.ink,
      }}
    >
      <span className="text-[10px]" style={{ fontFamily: fontFamily(style.font_body) }}>
        Langkah 2 dari 4
      </span>
      <span className="text-lg leading-none" style={{ fontFamily: fontFamily(style.font_display) }}>
        Pilih bingkai
      </span>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative flex aspect-[3/4] items-end justify-center p-1" style={{ ...box(colors.surface), outline: i === 1 ? `3px solid ${colors.primary}` : undefined, outlineOffset: 2 }}>
            <span className="text-[9px]" style={{ fontFamily: fontFamily(style.font_heading) }}>
              {["Klasik", "Pesta", "Polos"][i]}
            </span>
            {i === 1 && <span className="absolute -right-1.5 -top-1.5 size-3.5 rounded-full" style={{ background: colors.primary }} />}
          </div>
        ))}
      </div>
      <span className="self-end px-3 py-1.5 text-xs" style={{ ...box(style.button_color), color: style.button_text, fontFamily: fontFamily(style.font_heading) }}>
        LANJUT
      </span>
    </div>
  );
}

/** Gambar kecil model contoh foto (memakai penggambar sungguhan, diperkecil). */
function StripThumb({ model, photo, ink }: { model: StripModel; photo: StripPhoto; ink: string }) {
  const els = stripElements(model, "landscape", ink, photo);
  const b = bounds(els);
  const k = 56 / Math.max(b.w, b.h);
  return (
    <span aria-hidden className="relative block h-14 w-full overflow-hidden">
      <span className="absolute left-1/2 top-1/2" style={{ width: b.w, height: b.h, transform: `translate(-50%, -50%) scale(${k})` }}>
        {els.map((e) => (
          <span key={e.id} className="absolute block" style={{ ...elementStyle({ ...e, x: e.x - b.x, y: e.y - b.y }) }}>
            <ElementBody e={e} ctx={{ assets: {} }} />
          </span>
        ))}
      </span>
    </span>
  );
}
