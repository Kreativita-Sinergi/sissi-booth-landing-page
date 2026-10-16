"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ImagePlus, Loader2, Redo2, Sliders, Trash2, Undo2 } from "lucide-react";
import { cn } from "@/components/shared/cn";
import type { ActionState } from "@/lib/dash/action-state";
import { boothFonts, fontFamily } from "@/lib/dash/booth-fonts";
import type { UploadAssetResult } from "@/lib/dash/template-actions";
import type { DesignResult } from "@/lib/dash/theme-actions";
import { EASY_BUTTONS, EASY_DEFAULT, EASY_FONTS, EASY_LAYOUTS, EASY_PALETTES, buildEasy, readEasy, type EasyButton, type EasyConfig, type EasyFont } from "@/lib/dash/theme-easy";
import { STRIP_MODELS, STRIP_PHOTOS, type PreviewMode } from "@/lib/dash/theme-layout";
import type { TemplateCategory, Theme, ThemeAttract, ThemeColors, ThemeStyle } from "@/lib/dash/types";
import { Button, Dialog, DialogFooter, Switch } from "./client";
import { CategoryChips } from "./theme-forms";
import { ColorInput, Range, Section, Seg } from "./theme-editor-parts";
import { LayoutLayer, Scaled, boxCss } from "./theme-render";
import { IconBtn } from "./template-editor-parts";

/**
 * Editor tema — mode mudah (api.md §9.1b): formulir (susunan, latar, tulisan, logo, huruf, warna, tombol, info tambahan)
 * + pratinjau langsung landscape & portrait. Hasilnya gaya & susunan biasa (sama dengan mode lanjutan); isiannya disimpan
 * di `easy`. "Pindah ke mode lanjutan" tidak bisa dibalik.
 */

const MAX_FILE = 4 * 1024 * 1024;
const draftKey = (role: string) => `sb-theme-easy-${role}`;

type Data = { name: string; description: string; category_ids: string[]; cfg: EasyConfig };

/** Isi untuk mode lanjutan saat pindah dari mode mudah (tema belum disimpan). */
export type AdvancedSeed = { name: string; description: string; colors: ThemeColors; style: ThemeStyle; attract: ThemeAttract; category_ids: string[]; assets: Record<string, string> };

export function ThemeEasyEditor({
  theme,
  role,
  categories,
  backHref,
  save,
  create,
  uploadAsset,
  onAdvanced,
}: {
  theme: Theme | null;
  role: "admin" | "owner";
  categories: TemplateCategory[];
  backHref: string;
  save: (id: string, payload: string) => Promise<ActionState>;
  create: (payload: string) => Promise<DesignResult>;
  uploadAsset: (f: FormData) => Promise<UploadAssetResult>;
  /** Tema belum disimpan → pindah ke editor lanjutan di halaman yang sama dengan isi ini. */
  onAdvanced: (seed: AdvancedSeed) => void;
}) {
  const isNew = theme === null;
  const router = useRouter();
  const start = (): Data => ({
    name: theme?.name ?? "Tema baru",
    description: theme?.description ?? "",
    category_ids: theme?.categories.map((c) => c.id) ?? [],
    cfg: readEasy(theme?.easy) ?? EASY_DEFAULT,
  });
  const [data, setData] = useState<Data>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start()));
  const [assets, setAssets] = useState<Record<string, string>>(theme?.assets ?? {});
  const [preview, setPreview] = useState<PreviewMode>({ mode: "kiosk", gif: true });
  const [busy, setBusy] = useState<"" | "save" | "upload" | "switch">("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [ask, setAsk] = useState<null | "leave" | "advanced">(null);
  const [restore, setRestore] = useState<{ data: Data; assets: Record<string, string> } | null>(null);
  const hist = useRef<{ past: Data[]; future: Data[] }>({ past: [], future: [] });
  const [hv, setHv] = useState({ past: 0, future: 0 });
  const dataRef = useRef(data);
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const cfg = data.cfg;
  const built = buildEasy(cfg);
  const dirty = JSON.stringify(data) !== saved;

  // Riwayat: ketikan beruntun digabung (jeda 600 ms).
  const lastRec = useRef(0);
  const update = useCallback((fn: (d: Data) => Data) => {
    const now = Date.now();
    if (now - lastRec.current > 600) {
      hist.current.past.push(dataRef.current);
      if (hist.current.past.length > 100) hist.current.past.shift();
      hist.current.future = [];
      setHv({ past: hist.current.past.length, future: 0 });
    }
    lastRec.current = now;
    setData(fn);
  }, []);
  const set = <K extends keyof EasyConfig>(k: K, v: EasyConfig[K]) => update((d) => ({ ...d, cfg: { ...d.cfg, [k]: v } }));
  const undo = useCallback(() => {
    const p = hist.current.past.pop();
    if (!p) return;
    hist.current.future.push(dataRef.current);
    setData(p);
    lastRec.current = 0;
    setHv({ past: hist.current.past.length, future: hist.current.future.length });
  }, []);
  const redo = useCallback(() => {
    const f = hist.current.future.pop();
    if (!f) return;
    hist.current.past.push(dataRef.current);
    setData(f);
    lastRec.current = 0;
    setHv({ past: hist.current.past.length, future: hist.current.future.length });
  }, []);

  // Draf tema baru di browser.
  useEffect(() => {
    if (!isNew) return;
    try {
      const raw = localStorage.getItem(draftKey(role));
      if (!raw) return;
      const d = JSON.parse(raw) as { data: Data; assets: Record<string, string> };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- membaca penyimpanan browser sekali saat dibuka
      if (d.data?.cfg) setRestore(d);
    } catch {
      // penyimpanan browser tidak tersedia
    }
  }, [isNew, role]);
  useEffect(() => {
    if (!isNew || !dirty || restore) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(draftKey(role), JSON.stringify({ data, assets }));
      } catch {
        // abaikan
      }
    }, 500);
    return () => clearTimeout(t);
  }, [assets, data, dirty, isNew, restore, role]);
  useEffect(() => {
    if (!dirty || isNew) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty, isNew]);

  const payload = (d: Data, easy: EasyConfig | null) => {
    const b = buildEasy(d.cfg);
    return JSON.stringify({ name: d.name, description: d.description, category_ids: d.category_ids, colors: b.colors, style: b.style, attract: b.attract, easy });
  };
  const doSave = useCallback(async () => {
    setBusy("save");
    setMsg(null);
    const d = dataRef.current;
    const body = payload(d, d.cfg);
    const r: DesignResult = isNew ? await create(body) : await save(theme!.id, body);
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.message ?? "Tema gagal disimpan." });
    setSaved(JSON.stringify(d));
    setMsg({ ok: true, text: "Tema disimpan dan siap dipakai booth." });
    if (isNew && r.id) {
      try {
        localStorage.removeItem(draftKey(role));
      } catch {
        // abaikan
      }
      router.replace(`${backHref}/${r.id}`);
    }
  }, [backHref, create, isNew, role, router, save, theme]);

  const toAdvanced = async () => {
    const d = dataRef.current;
    const b = buildEasy(d.cfg);
    if (isNew) {
      try {
        localStorage.removeItem(draftKey(role));
      } catch {
        // abaikan
      }
      onAdvanced({ name: d.name, description: d.description, colors: b.colors, style: b.style, attract: b.attract, category_ids: d.category_ids, assets });
      return;
    }
    setBusy("switch");
    const r = await save(theme!.id, payload(d, null));
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.message ?? "Gagal pindah ke mode lanjutan." });
    setSaved(JSON.stringify(d));
    router.refresh();
  };

  useEffect(() => {
    const h = (ev: KeyboardEvent) => {
      const mod = ev.metaKey || ev.ctrlKey;
      if (mod && ev.key.toLowerCase() === "s") {
        ev.preventDefault();
        void doSave();
      }
      const t = ev.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (mod && ev.key.toLowerCase() === "z") {
        ev.preventDefault();
        if (ev.shiftKey) redo();
        else undo();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [doSave, redo, undo]);

  const upload = async (file: File | undefined, key: "bg_image" | "logo" | "art_image") => {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) return setMsg({ ok: false, text: "Gambar harus PNG atau JPG." });
    if (file.size > MAX_FILE) return setMsg({ ok: false, text: "Gambar maksimal 4 MB. Perkecil dulu (mis. simpan sebagai JPG)." });
    setBusy("upload");
    const f = new FormData();
    f.set("file", file);
    const r = await uploadAsset(f);
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.message });
    setAssets((a) => ({ ...a, [r.asset.id]: r.asset.url }));
    update((d) => ({ ...d, cfg: { ...d.cfg, [key]: r.asset.id, ...(key === "art_image" ? { art: "gambar" as const } : {}) } }));
  };

  /** Foto contoh ke-i (mode mudah, isi "Foto sendiri"). */
  const uploadSlot = async (file: File | undefined, i: number) => {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type) || file.size > MAX_FILE) return setMsg({ ok: false, text: "Foto harus PNG/JPG, maks. 4 MB." });
    setBusy("upload");
    const f = new FormData();
    f.set("file", file);
    const r = await uploadAsset(f);
    setBusy("");
    if (!r.ok) return setMsg({ ok: false, text: r.message });
    setAssets((a) => ({ ...a, [r.asset.id]: r.asset.url }));
    update((d) => {
      const imgs = [...d.cfg.strip_images];
      imgs[i] = r.asset.id;
      return { ...d, cfg: { ...d.cfg, strip_images: imgs } };
    });
  };

  const ctx = { assets, style: built.style };

  return (
    <div className="flex flex-col gap-3 lg:fixed lg:inset-0 lg:z-40 lg:bg-canvas lg:p-3">
      <Dialog open={ask !== null} onClose={() => setAsk(null)} title={ask === "leave" ? "Keluar tanpa menyimpan?" : "Pindah ke mode lanjutan?"}>
        {ask === "leave" ? (
          <p className="text-sm">{isNew ? "Tema baru ini belum masuk daftar tema. Drafnya tetap tersimpan di browser ini dan bisa dilanjutkan lewat Tema baru." : "Perubahan di tema ini belum disimpan dan akan hilang."}</p>
        ) : (
          <div className="flex flex-col gap-2 text-sm">
            <p>Di mode lanjutan semua benda bisa digeser, diubah ukuran, dan diatur satu per satu.</p>
            <p className="rounded-lg bg-warning-soft px-3 py-2 text-warning">
              Tema ini <b>tidak bisa kembali ke mode mudah</b> setelah pindah. {isNew ? "" : "Isian saat ini ikut disimpan."}
            </p>
          </div>
        )}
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
              else void toAdvanced();
            }}
          >
            {ask === "leave" ? "Keluar" : "Pindah"}
          </Button>
        </DialogFooter>
      </Dialog>
      <Dialog open={restore !== null} onClose={() => setRestore(null)} title="Lanjutkan draf?">
        <p className="text-sm">Ada tema baru yang belum disimpan dari sebelumnya{restore ? ` ("${restore.data.name}")` : ""}. Lanjutkan, atau mulai dari awal?</p>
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
                setData({ ...restore.data, cfg: readEasy(restore.data.cfg) ?? EASY_DEFAULT });
                setAssets((a) => ({ ...a, ...restore.assets }));
              }
              setRestore(null);
            }}
          >
            Lanjutkan draf
          </Button>
        </DialogFooter>
      </Dialog>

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
          value={data.name}
          maxLength={40}
          onChange={(e) => update((d) => ({ ...d, name: e.target.value }))}
          aria-label="Nama tema"
          className="h-8 w-44 min-w-0 rounded-lg border border-transparent px-2 text-sm font-semibold outline-none hover:border-edge focus:border-primary"
        />
        <span className="inline-flex h-6 items-center gap-1 rounded-full bg-primary-soft px-2 text-[11px] font-medium text-primary ring-1 ring-inset ring-primary/20">Mode mudah</span>
        <div className="mx-auto flex flex-wrap items-center gap-2">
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
        <IconBtn label="Urungkan (⌘Z)" onClick={undo} disabled={hv.past === 0}>
          <Undo2 className="size-4" strokeWidth={2} />
        </IconBtn>
        <IconBtn label="Ulangi (⇧⌘Z)" onClick={redo} disabled={hv.future === 0}>
          <Redo2 className="size-4" strokeWidth={2} />
        </IconBtn>
        <button type="button" onClick={() => setAsk("advanced")} disabled={busy === "switch"} className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas disabled:opacity-50">
          {busy === "switch" ? <Loader2 className="size-3.5 animate-spin" /> : <Sliders className="size-3.5" strokeWidth={2} />}
          Mode lanjutan
        </button>
        <button
          type="button"
          onClick={() => void doSave()}
          disabled={busy === "save" || (!dirty && !isNew)}
          className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-medium text-white shadow-card hover:bg-primary-hover disabled:opacity-50"
        >
          {busy === "save" && <Loader2 className="size-4 animate-spin" />}
          {dirty || isNew ? "Simpan" : "Tersimpan"}
        </button>
      </header>

      {msg && (
        <div role={msg.ok ? "status" : "alert"} className={cn("flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-sm", msg.ok ? "border-success/20 bg-success-soft text-success" : "border-danger/20 bg-danger-soft text-danger")}>
          <p className="font-medium">{msg.text}</p>
          <button type="button" onClick={() => setMsg(null)} className="text-xs underline">
            Tutup
          </button>
        </div>
      )}

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[380px_minmax(0,1fr)]">
        {/* Formulir */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-edge bg-surface shadow-card">
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Section title="1 · Susunan">
              <div className="grid grid-cols-3 gap-2">
                {EASY_LAYOUTS.map((l) => (
                  <button
                    key={l.value}
                    type="button"
                    aria-pressed={cfg.layout === l.value}
                    onClick={() => set("layout", l.value)}
                    title={l.hint}
                    className={cn("flex flex-col items-center gap-1.5 rounded-lg p-2 text-xs font-medium ring-1 ring-inset", cfg.layout === l.value ? "bg-primary-soft text-primary ring-2 ring-primary" : "ring-edge hover:bg-canvas")}
                  >
                    <LayoutIcon kind={l.value} />
                    {l.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-subtle">{EASY_LAYOUTS.find((l) => l.value === cfg.layout)?.hint}.</p>
              {cfg.layout === "kiri" && (
                <div className="flex flex-col gap-2">
                  <Seg
                    label="Hiasan di kanan"
                    value={cfg.art}
                    onChange={(v) => set("art", v)}
                    options={[
                      { value: "strip", label: "Contoh foto" },
                      { value: "gambar", label: "Gambar sendiri" },
                      { value: "none", label: "Kosong" },
                    ]}
                  />
                  {cfg.art === "gambar" && <ImageField label="Gambar hiasan" id={cfg.art_image} url={cfg.art_image ? assets[cfg.art_image] : undefined} busy={busy === "upload"} onPick={(f) => void upload(f, "art_image")} onClear={() => set("art_image", null)} />}
                  {cfg.art === "strip" && (
                    <>
                      <div className="grid grid-cols-4 gap-1.5">
                        {STRIP_MODELS.map((m) => (
                          <button key={m.key} type="button" aria-pressed={cfg.strip_model === m.key} onClick={() => set("strip_model", m.key)} className={cn("rounded-lg px-1 py-1.5 text-[11px] font-medium leading-tight ring-1 ring-inset", cfg.strip_model === m.key ? "bg-primary-soft text-primary ring-2 ring-primary" : "text-fg ring-edge hover:bg-canvas")}>
                            {m.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
                        Isi foto
                        <div className="flex flex-wrap gap-1">
                          {STRIP_PHOTOS.map((p) => (
                            <button key={p.value} type="button" aria-pressed={cfg.strip_photo === p.value} onClick={() => set("strip_photo", p.value)} className={cn("h-7 rounded-full px-2.5 text-xs font-medium ring-1 ring-inset", cfg.strip_photo === p.value ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong hover:text-fg")}>
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      {cfg.strip_photo === "image" && (
                        <div className="grid grid-cols-4 gap-1.5">
                          {Array.from({ length: Math.min(4, cfg.strip_images.length + 1) }, (_, i) => {
                            const id = cfg.strip_images[i];
                            return (
                              <label key={i} title={id ? "Ganti foto" : "Tambah foto"} className="relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-canvas ring-1 ring-inset ring-edge-strong hover:ring-primary">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                {id && assets[id] ? <img src={assets[id]} alt="" className="size-full object-cover" /> : <ImagePlus className="size-4 text-subtle" strokeWidth={2} />}
                                <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => (void uploadSlot(e.target.files?.[0], i), (e.target.value = ""))} />
                              </label>
                            );
                          })}
                        </div>
                      )}
                      <div className="grid grid-cols-4 gap-2">
                        {cfg.strip_colors.map((c, i) => (
                          <ColorDot key={i} label={`Warna foto ${i + 1}`} value={c} onChange={(v) => set("strip_colors", cfg.strip_colors.map((x, j) => (j === i ? v : x)))} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </Section>

            <Section title="2 · Latar">
              <ColorInput label="Warna latar" value={cfg.bg_color} onChange={(v) => set("bg_color", v)} />
              <ImageField label="Foto latar (opsional)" id={cfg.bg_image} url={cfg.bg_image ? assets[cfg.bg_image] : undefined} busy={busy === "upload"} onPick={(f) => void upload(f, "bg_image")} onClear={() => set("bg_image", null)} hint="Ideal 1440×900 (landscape). Untuk portrait, foto dipotong otomatis." />
              {cfg.bg_image && <Range label="Gelapkan foto (agar tulisan terbaca)" value={cfg.bg_dim} min={0} max={70} onChange={(v) => set("bg_dim", v)} unit="%" />}
            </Section>

            <Section title="3 · Tulisan">
              <Text label="Judul" value={cfg.title} max={60} onChange={(v) => set("title", v)} />
              <Text label="Subjudul (opsional)" value={cfg.subtitle} max={120} onChange={(v) => set("subtitle", v)} />
              <Text label="Tulisan tombol" value={cfg.button} max={24} onChange={(v) => set("button", v)} />
            </Section>

            <Section title="4 · Logo">
              <ImageField label="Logo (opsional, PNG transparan)" id={cfg.logo} url={cfg.logo ? assets[cfg.logo] : undefined} busy={busy === "upload"} onPick={(f) => void upload(f, "logo")} onClear={() => set("logo", null)} />
            </Section>

            <Section title="5 · Gaya huruf">
              <div className={cn("grid grid-cols-2 gap-2", boothFonts)}>
                {(Object.keys(EASY_FONTS) as EasyFont[]).map((k) => {
                  const f = EASY_FONTS[k];
                  const on = cfg.font === k;
                  return (
                    <button key={k} type="button" aria-pressed={on} onClick={() => set("font", k)} className={cn("flex flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left ring-1 ring-inset", on ? "bg-primary-soft ring-2 ring-primary" : "ring-edge hover:bg-canvas")}>
                      <span className="text-xl leading-tight text-fg" style={{ fontFamily: fontFamily(f.display), fontWeight: f.weight }}>
                        Cekrek!
                      </span>
                      <span className="text-[11px] text-subtle" style={{ fontFamily: fontFamily(f.body) }}>
                        {f.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section title="6 · Warna tulisan">
              <div className="grid grid-cols-2 gap-3">
                <ColorInput label="Judul" value={cfg.text_color} onChange={(v) => set("text_color", v)} />
                <ColorInput label="Subjudul & teks kecil" value={cfg.subtitle_color} onChange={(v) => set("subtitle_color", v)} />
              </div>
              <p className="text-xs text-subtle">Pastikan tulisan terbaca di atas latar (mis. tulisan putih di latar gelap).</p>
            </Section>

            <Section title="7 · Tombol">
              <div className={cn("grid grid-cols-3 gap-2", boothFonts)}>
                {(Object.keys(EASY_BUTTONS) as EasyButton[]).map((k) => {
                  const t = EASY_BUTTONS[k].make(cfg.button_color, cfg.button_text_color);
                  const on = cfg.button_style === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={on}
                      onClick={() => set("button_style", k)}
                      className={cn("flex flex-col items-center gap-2 rounded-lg px-1.5 pb-2 pt-3 ring-1 ring-inset", on ? "bg-primary-soft ring-2 ring-primary" : "ring-edge hover:bg-canvas")}
                      style={{ background: on ? undefined : cfg.bg_color }}
                    >
                      <span
                        className="flex h-8 w-full items-center justify-center text-[11px]"
                        style={{ ...boxCss({ ...t.box, padding: 0, radius: Math.min(t.box.radius, 999) / 2, stroke: t.box.stroke / 2, shadow: t.box.shadow && { ...t.box.shadow, x: t.box.shadow.x / 2, y: t.box.shadow.y / 2, blur: t.box.shadow.blur / 2 } }), color: t.text ?? cfg.button_text_color, fontFamily: fontFamily(built.style.font_heading), fontWeight: 700 }}
                      >
                        MULAI
                      </span>
                      <span className={cn("text-[11px] font-medium", on ? "text-primary" : "text-subtle")} style={on ? undefined : { color: cfg.text_color }}>
                        {EASY_BUTTONS[k].label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ColorInput label="Warna tombol" value={cfg.button_color} onChange={(v) => set("button_color", v)} />
                <ColorInput label="Tulisan tombol" value={cfg.button_text_color} onChange={(v) => set("button_text_color", v)} />
              </div>
              <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
                Paduan latar & tombol
                <div className="flex flex-wrap gap-1.5">
                  {EASY_PALETTES.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      title={p.label}
                      onClick={() => update((d) => ({ ...d, cfg: { ...d.cfg, bg_color: p.colors[0], button_color: p.colors[1], button_text_color: p.colors[2] } }))}
                      className="flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 text-xs font-normal text-fg ring-1 ring-inset ring-edge hover:bg-canvas"
                    >
                      <span className="flex overflow-hidden rounded-full ring-1 ring-edge">
                        {p.colors.slice(0, 2).map((c, i) => (
                          <span key={i} className="size-4" style={{ background: c }} />
                        ))}
                      </span>
                      {p.label}
                    </button>
                  ))}
                </div>
                <span className="font-normal">Hanya mengganti warna latar & tombol — warna tulisan tetap pilihanmu.</span>
              </div>
            </Section>

            <Section title="8 · Info tambahan">
              {(
                [
                  ["show_event", "Nama acara", "Tampil di mode event"],
                  ["show_price", "Harga mulai", "Tampil di mode kiosk"],
                  ["show_gif", "Stiker GIF + Boomerang", "Hanya bila GIF aktif di booth"],
                  ["show_free", "Label \"Gratis cetak\"", "Tampil di mode event"],
                ] as const
              ).map(([k, label, hint]) => (
                <label key={k} className="flex items-center justify-between gap-2">
                  <span>
                    <span className="block text-sm">{label}</span>
                    <span className="block text-xs text-subtle">{hint}</span>
                  </span>
                  <Switch checked={cfg[k]} onChange={(v) => set(k, v)} label={label} />
                </label>
              ))}
            </Section>

            <Section title="Info tema">
              <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
                Keterangan
                <textarea
                  value={data.description}
                  maxLength={160}
                  rows={2}
                  onChange={(e) => update((d) => ({ ...d, description: e.target.value }))}
                  className="rounded-lg border border-edge-strong bg-surface px-2.5 py-2 text-sm font-normal text-fg shadow-card outline-none focus:border-primary"
                />
              </label>
              <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
                Kategori frame &quot;sesuai tema&quot;
                <CategoryChips categories={categories} value={data.category_ids} onChange={(category_ids) => update((d) => ({ ...d, category_ids }))} name="category_ids" />
              </div>
            </Section>
          </div>
        </aside>

        {/* Pratinjau */}
        <main className="flex min-h-[420px] min-w-0 flex-col gap-3 overflow-y-auto rounded-xl border border-edge bg-canvas p-4 shadow-card">
          <p className="flex items-center gap-1.5 text-xs text-subtle">
            <Check className="size-3.5 text-success" strokeWidth={2.5} />
            Tombol MULAI & teks persetujuan otomatis ada — tema ini siap dipakai booth setelah disimpan.
          </p>
          <div className="flex min-h-0 flex-1 flex-col items-start gap-4 xl:flex-row">
            <figure className="flex w-full min-w-0 flex-1 flex-col gap-1.5">
              <figcaption className="text-xs font-medium text-subtle">Landscape</figcaption>
              <Scaled o="landscape" className="w-full rounded-lg shadow-pop">
                <LayoutLayer layout={built.attract.landscape} ctx={ctx} preview={preview} o="landscape" />
              </Scaled>
            </figure>
            <figure className="flex w-full max-w-[280px] shrink-0 flex-col gap-1.5 xl:w-[24%]">
              <figcaption className="text-xs font-medium text-subtle">Portrait</figcaption>
              <Scaled o="portrait" className="w-full rounded-lg shadow-pop">
                <LayoutLayer layout={built.attract.portrait!} ctx={ctx} preview={preview} o="portrait" />
              </Scaled>
            </figure>
          </div>
        </main>
      </div>
    </div>
  );
}

function Text({ label, value, max, onChange }: { label: string; value: string; max: number; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
      <span className="flex justify-between">
        {label}
        <span className="tabular-nums">
          {value.length}/{max}
        </span>
      </span>
      <input value={value} maxLength={max} onChange={(e) => onChange(e.target.value)} className="h-10 rounded-lg border border-edge-strong bg-surface px-3 text-sm font-normal text-fg shadow-card outline-none focus:border-primary focus:ring-3 focus:ring-primary/15" />
    </label>
  );
}

function ColorDot({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label title={label} className="flex h-9 cursor-pointer items-center justify-center rounded-lg ring-1 ring-inset ring-edge-strong" style={{ background: value }}>
      <input type="color" value={value.slice(0, 7)} onChange={(e) => onChange(e.target.value.toUpperCase())} className="size-0 opacity-0" aria-label={label} />
    </label>
  );
}

function ImageField({ label, id, url, busy, onPick, onClear, hint }: { label: string; id: string | null; url?: string; busy: boolean; onPick: (f: File | undefined) => void; onClear: () => void; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col gap-1.5 text-xs font-medium text-subtle">
      {label}
      <input ref={input} type="file" accept="image/png,image/jpeg" hidden onChange={(e) => (onPick(e.target.files?.[0]), (e.target.value = ""))} />
      {id && url ? (
        <div className="flex items-center gap-2 rounded-lg p-1.5 ring-1 ring-inset ring-edge">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="h-12 w-20 rounded object-contain" style={{ background: "repeating-conic-gradient(#e5e7eb 0% 25%, #fff 0% 50%) 50% / 12px 12px" }} />
          <button type="button" onClick={() => input.current?.click()} className="h-8 flex-1 rounded-md text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
            Ganti
          </button>
          <button type="button" onClick={onClear} aria-label="Hapus gambar" className="flex size-8 items-center justify-center rounded-md text-danger ring-1 ring-inset ring-danger/30 hover:bg-danger-soft">
            <Trash2 className="size-4" strokeWidth={2} />
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => input.current?.click()} disabled={busy} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium text-fg ring-1 ring-inset ring-edge-strong hover:bg-canvas disabled:opacity-50">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" strokeWidth={2} />}
          Unggah gambar
        </button>
      )}
      {hint && <span className="font-normal">{hint}</span>}
    </div>
  );
}

/** Ikon kecil susunan (kotak layar). */
function LayoutIcon({ kind }: { kind: "tengah" | "kiri" | "bawah" }) {
  return (
    <svg viewBox="0 0 64 40" className="h-8 w-12" aria-hidden>
      <rect x="1" y="1" width="62" height="38" rx="4" fill={kind === "bawah" ? "currentColor" : "none"} opacity={kind === "bawah" ? 0.18 : 1} stroke="currentColor" strokeWidth="1.5" />
      {kind === "tengah" && (
        <>
          <rect x="16" y="11" width="32" height="5" rx="1.5" fill="currentColor" />
          <rect x="22" y="19" width="20" height="2.5" rx="1" fill="currentColor" opacity="0.5" />
          <rect x="24" y="26" width="16" height="6" rx="3" fill="currentColor" />
        </>
      )}
      {kind === "kiri" && (
        <>
          <rect x="6" y="11" width="24" height="5" rx="1.5" fill="currentColor" />
          <rect x="6" y="19" width="18" height="2.5" rx="1" fill="currentColor" opacity="0.5" />
          <rect x="6" y="26" width="14" height="6" rx="3" fill="currentColor" />
          <rect x="38" y="7" width="8" height="26" rx="1.5" fill="currentColor" opacity="0.6" transform="rotate(6 42 20)" />
          <rect x="48" y="7" width="8" height="26" rx="1.5" fill="currentColor" opacity="0.6" transform="rotate(-5 52 20)" />
        </>
      )}
      {kind === "bawah" && (
        <>
          <rect x="6" y="22" width="26" height="5" rx="1.5" fill="currentColor" />
          <rect x="6" y="30" width="18" height="2.5" rx="1" fill="currentColor" opacity="0.5" />
          <rect x="44" y="26" width="14" height="6" rx="3" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
