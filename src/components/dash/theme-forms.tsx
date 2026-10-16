"use client";

import { useState } from "react";
import { Check, Lock, Palette } from "lucide-react";
import { cn } from "@/components/shared/cn";
import { setBoothAppearance } from "@/lib/dash/theme-actions";
import type { BoothAppearance, TemplateCategory, TemplateFilter, Theme } from "@/lib/dash/types";
import { ActionForm, Button, DialogAction, DialogFooter, SubmitButton } from "./client";
import { ThemeThumb } from "./theme-render";

/** Pilihan kategori (chip) + input tersembunyi `name` per id terpilih. */
export function CategoryChips({ categories, value, onChange, name }: { categories: TemplateCategory[]; value: string[]; onChange: (v: string[]) => void; name: string }) {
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
      {(close) => <AppearanceForm appearance={appearance} themes={themes.filter((t) => t.ready)} categories={categories} onDone={close} />}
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
                    <ThemeThumb theme={t} className="w-full rounded-lg" />
                    <span className="flex items-center justify-between gap-1 px-1 pb-0.5 text-sm font-medium">
                      <span className="min-w-0 truncate">
                        {t.name}
                        {t.mine && <span className="ml-1 text-xs font-normal text-subtle">· milikku</span>}
                      </span>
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
