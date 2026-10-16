import { cn } from "@/components/shared/cn";
import type { Theme, ThemeColors } from "@/lib/dash/types";
import { ThemeThumb } from "./theme-render";

/** Kartu tema (server-safe): gambar Layar tunggu landscape + portrait kecil, nama, keterangan, tombol aksi. */
export function ThemeCard({ theme, badges, meta, actions, dim }: { theme: Theme; badges?: React.ReactNode; meta?: React.ReactNode; actions: React.ReactNode; dim?: boolean }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-edge bg-surface shadow-card">
      {/* Redup hanya di gambar: opacity di seluruh kartu membuat lapisan baru yang mengurung dialog di dalamnya. */}
      <div className={cn("flex items-end gap-2 border-b border-edge bg-canvas p-3", dim && "opacity-60 grayscale-[30%]")}>
        <ThemeThumb theme={theme} className="min-w-0 flex-1 rounded-md shadow-card" />
        <ThemeThumb theme={theme} o="portrait" className="w-[22%] shrink-0 rounded-md shadow-card" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="min-w-0 truncate font-semibold">{theme.name}</h2>
          <span className="flex shrink-0 gap-1">{badges}</span>
        </div>
        {theme.description && <p className="text-sm text-subtle">{theme.description}</p>}
        {meta && <p className="text-xs text-subtle">{meta}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">{actions}</div>
      </div>
    </article>
  );
}

const PILL = { info: "bg-info-soft text-info ring-info/20", warn: "bg-warning-soft text-warning ring-warning/20", gray: "bg-canvas text-subtle ring-edge" };

export function Pill({ tone = "gray", children }: { tone?: keyof typeof PILL; children: React.ReactNode }) {
  return <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", PILL[tone])}>{children}</span>;
}

/** Deret 4 warna tema (untuk baris ringkas). */
export function ThemeSwatches({ colors, className }: { colors: ThemeColors; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex overflow-hidden rounded-md ring-1 ring-inset ring-edge", className)}>
      {[colors.background, colors.surface, colors.primary, colors.ink].map((c, i) => (
        <span key={i} className="size-4" style={{ background: c }} />
      ))}
    </span>
  );
}
