"use client";

import { useState } from "react";
import { Check, Lock, Package, Palette, Plus } from "lucide-react";
import { cn } from "@/components/shared/cn";
import { saveTheme, setBoothAppearance, uploadThemePackage } from "@/lib/dash/theme-actions";
import type { BoothAppearance, TemplateCategory, TemplateFilter, Theme, ThemeColors } from "@/lib/dash/types";
import { ActionForm, Button, DialogAction, DialogFooter, Field, SubmitButton, Switch } from "./client";
import { ThemePreview } from "./theme-ui";

const COLOR_FIELDS: [keyof ThemeColors, string, string][] = [
  ["background", "Latar", "Warna latar layar booth"],
  ["surface", "Kartu", "Kotak/kartu di atas latar"],
  ["primary", "Utama", "Tombol & aksen"],
  ["ink", "Teks", "Warna tulisan"],
];

const DEFAULT_COLORS: ThemeColors = { background: "#F5F7FA", surface: "#FFFFFF", primary: "#2563EB", ink: "#101828" };

/** Pilihan kategori (chip) + input tersembunyi `name` per id terpilih. */
function CategoryChips({ categories, value, onChange, name }: { categories: TemplateCategory[]; value: string[]; onChange: (v: string[]) => void; name: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {categories.map((c) => {
        const on = value.includes(c.id);
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== c.id) : [...value, c.id])}
            className={cn("h-7 rounded-full px-3 text-xs font-medium ring-1 ring-inset", on ? "bg-primary-soft text-primary ring-primary/30" : "bg-surface text-subtle ring-edge-strong hover:text-fg")}
          >
            {c.name}
          </button>
        );
      })}
      {categories.length === 0 && <span className="text-xs text-subtle">Belum ada kategori.</span>}
      {value.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}
    </div>
  );
}

/** Dialog tambah / ubah tema (admin Sissi), dengan pratinjau warna langsung. */
export function ThemeFormButton({ theme, categories }: { theme?: Theme; categories: TemplateCategory[] }) {
  return (
    <DialogAction
      label={theme ? "Ubah" : "Tema baru"}
      title={theme ? `Ubah tema ${theme.name}` : "Tema baru"}
      tone={theme ? "white" : "blue"}
      small
      wide
      icon={theme ? undefined : <Plus className="size-4" strokeWidth={2} />}
    >
      {(close) => <ThemeForm theme={theme} categories={categories} onDone={close} />}
    </DialogAction>
  );
}

function ThemeForm({ theme, categories, onDone }: { theme?: Theme; categories: TemplateCategory[]; onDone: () => void }) {
  const [colors, setColors] = useState<ThemeColors>(theme?.colors ?? DEFAULT_COLORS);
  const [cats, setCats] = useState<string[]>(theme?.categories.map((c) => c.id) ?? []);
  const [active, setActive] = useState(theme?.active ?? true);
  const [name, setName] = useState(theme?.name ?? "");
  return (
    <ActionForm action={saveTheme} onDone={(s) => s.ok && onDone()}>
      {(s) => (
        <div className="flex flex-col gap-4">
          {theme && <input type="hidden" name="id" value={theme.id} />}
          <input type="hidden" name="active" value={active ? "1" : "0"} />
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem]">
            <div className="flex min-w-0 flex-col gap-3">
              <Field label="Nama" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="mis. Neon Party" required maxLength={40} error={s.fields?.name} />
              {!theme && (
                <Field
                  label="Slug"
                  name="slug"
                  placeholder="mis. neon-party"
                  required
                  pattern="[a-z0-9-]{2,40}"
                  error={s.fields?.slug}
                  hint="Huruf kecil, angka, tanda minus. Tidak bisa diubah setelah dibuat."
                />
              )}
              <Field label="Deskripsi" name="description" defaultValue={theme?.description} maxLength={160} placeholder="Satu kalimat suasana tema" error={s.fields?.description} />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium">Pratinjau</span>
              <ThemePreview colors={colors} name={name || "Nama tema"} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Warna</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {COLOR_FIELDS.map(([k, label, hint]) => (
                <label key={k} title={hint} className="flex items-center gap-2 rounded-lg px-2 py-1.5 ring-1 ring-inset ring-edge-strong">
                  <input
                    type="color"
                    value={colors[k]}
                    onChange={(e) => setColors({ ...colors, [k]: e.target.value.toUpperCase() })}
                    className="size-7 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
                    aria-label={label}
                  />
                  <span className="min-w-0">
                    <span className="block text-xs font-medium">{label}</span>
                    <span className="block font-mono text-[11px] text-subtle">{colors[k]}</span>
                  </span>
                  <input type="hidden" name={k} value={colors[k]} />
                </label>
              ))}
            </div>
            {Object.keys(s.fields ?? {}).some((f) => f.startsWith("colors")) && <span className="text-xs text-danger">Periksa lagi warnanya (format #RRGGBB).</span>}
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">
              Kategori template <span className="font-normal text-subtle">(frame &quot;sesuai tema&quot;)</span>
            </span>
            <CategoryChips categories={categories} value={cats} onChange={setCats} name="category_ids" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Urutan" name="sort" type="number" inputMode="numeric" defaultValue={String(theme?.sort ?? 100)} error={s.fields?.sort} hint="Angka kecil tampil lebih dulu." />
            <label className="flex items-center justify-between gap-3 self-start rounded-lg bg-canvas px-3 py-2.5 sm:mt-6">
              <span className="text-sm">
                <span className="font-medium">Aktif</span>
                <span className="block text-xs text-subtle">Bisa dipilih pemilik booth.</span>
              </span>
              <Switch checked={active} onChange={setActive} label="Aktif" />
            </label>
          </div>
          <DialogFooter>
            <Button type="button" onClick={onDone}>
              Batal
            </Button>
            <SubmitButton>Simpan</SubmitButton>
          </DialogFooter>
        </div>
      )}
    </ActionForm>
  );
}

/** Dialog unggah paket zip tema (admin). */
export function ThemePackageButton({ theme }: { theme: Theme }) {
  return (
    <DialogAction label="Paket" title={`Paket tema ${theme.name}`} small icon={<Package className="size-4" strokeWidth={2} />}>
      {(close) => (
        <ActionForm action={uploadThemePackage} onDone={(s) => s.ok && close()}>
          {(s) => (
            <div className="flex flex-col gap-3 text-sm">
              <input type="hidden" name="id" value={theme.id} />
              <p className="text-subtle">
                {theme.builtin ? "Tema ini sudah ikut aplikasi. " : ""}
                Paket berisi aset tema (warna, font, ornamen, suara) dalam satu file .zip, maks. 20 MB. Booth mengunduh versi terbaru saat sinkron.
              </p>
              <p className="rounded-lg bg-canvas px-3 py-2 text-xs">
                {theme.package_url ? (
                  <>
                    Versi {theme.version} · {(theme.package_size / 1024 / 1024).toFixed(1)} MB ·{" "}
                    <a href={theme.package_url} className="font-medium text-primary hover:underline">
                      unduh
                    </a>
                  </>
                ) : (
                  "Belum ada paket."
                )}
              </p>
              <Field label="File .zip" name="file" type="file" accept=".zip,application/zip" required error={s.fields?.file} />
              <DialogFooter>
                <Button type="button" onClick={close}>
                  Batal
                </Button>
                <SubmitButton>Unggah</SubmitButton>
              </DialogFooter>
            </div>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

const FILTERS: [TemplateFilter, string, string][] = [
  ["theme", "Sesuai tema", "Frame dari kategori tema booth"],
  ["all", "Semua", "Semua template yang aktif"],
  ["categories", "Kategori tertentu", "Pilih kategorinya sendiri"],
];

/** Dialog pemilik: tema booth + frame yang tampil ke tamu. */
export function AppearanceButton({
  boothName,
  appearance,
  themes,
  categories,
}: {
  boothName: string;
  appearance: BoothAppearance;
  themes: Theme[];
  categories: TemplateCategory[];
}) {
  return (
    <DialogAction label="Ubah tampilan" title={`Tampilan ${boothName}`} small wide icon={<Palette className="size-4" strokeWidth={2} />}>
      {(close) => <AppearanceForm appearance={appearance} themes={themes} categories={categories} onDone={close} />}
    </DialogAction>
  );
}

function AppearanceForm({ appearance, themes, categories, onDone }: { appearance: BoothAppearance; themes: Theme[]; categories: TemplateCategory[]; onDone: () => void }) {
  const def = themes.find((t) => t.slug === "default");
  const [themeId, setThemeId] = useState(appearance.theme_locked ? (def?.id ?? "") : (appearance.theme_id ?? def?.id ?? ""));
  const [filter, setFilter] = useState<TemplateFilter>(appearance.template_filter);
  const [cats, setCats] = useState<string[]>(appearance.template_category_ids);
  const chosen = themes.find((t) => t.id === themeId);
  return (
    <ActionForm action={setBoothAppearance} onDone={(s) => s.ok && onDone()}>
      {(s) => (
        <div className="flex flex-col gap-5">
          <input type="hidden" name="booth_id" value={appearance.booth_id} />
          <input type="hidden" name="theme_id" value={themeId} />
          <input type="hidden" name="template_filter" value={filter} />
          <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold">Tema</h3>
            {appearance.theme_locked && (
              <p className="flex items-start gap-2 rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning">
                <Lock className="mt-px size-3.5 shrink-0" strokeWidth={2} />
                Booth ini memakai paket harian, jadi tampilannya tetap tema Default. Pakai paket bulanan/tahunan untuk memilih tema lain.
              </p>
            )}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {themes.map((t) => {
                const off = appearance.theme_locked && t.slug !== "default";
                const on = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={off}
                    aria-pressed={on}
                    onClick={() => setThemeId(t.id)}
                    title={t.description}
                    className={cn(
                      "relative flex flex-col gap-1.5 rounded-xl p-1.5 text-left ring-1 ring-inset disabled:cursor-not-allowed disabled:opacity-45",
                      on ? "bg-primary-soft ring-2 ring-primary" : "ring-edge hover:ring-edge-strong",
                    )}
                  >
                    <ThemePreview colors={t.colors} name={t.name} />
                    <span className="flex items-center justify-between gap-1 px-1 pb-0.5 text-sm font-medium">
                      {t.name}
                      {on ? <Check className="size-4 text-primary" strokeWidth={2.5} /> : off && <Lock className="size-3.5 text-subtle" strokeWidth={2} />}
                    </span>
                  </button>
                );
              })}
            </div>
            {s.fields?.theme_id && <span className="text-xs text-danger">{s.fields.theme_id}</span>}
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold">Frame yang tampil ke tamu</h3>
            <div className="grid gap-1.5 sm:grid-cols-3">
              {FILTERS.map(([k, label, hint]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={filter === k}
                  onClick={() => setFilter(k)}
                  className={cn("rounded-lg px-3 py-2 text-left ring-1 ring-inset", filter === k ? "bg-primary-soft ring-2 ring-primary" : "ring-edge hover:ring-edge-strong")}
                >
                  <span className={cn("block text-sm font-medium", filter === k && "text-primary")}>{label}</span>
                  <span className="block text-xs text-subtle">{k === "theme" && chosen ? `Kategori tema ${chosen.name}: ${chosen.categories.map((c) => c.name).join(", ") || "—"}` : hint}</span>
                </button>
              ))}
            </div>
            {filter === "categories" && <CategoryChips categories={categories} value={cats} onChange={setCats} name="category_ids" />}
            {s.fields?.template_category_ids && <span className="text-xs text-danger">{s.fields.template_category_ids}</span>}
          </section>
          <DialogFooter>
            <Button type="button" onClick={onDone}>
              Batal
            </Button>
            <SubmitButton>Simpan</SubmitButton>
          </DialogFooter>
        </div>
      )}
    </ActionForm>
  );
}
