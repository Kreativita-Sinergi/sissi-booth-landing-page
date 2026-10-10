import { cn } from "@/components/shared/cn";
import type { ThemeColors } from "@/lib/dash/types";

/**
 * Pratinjau mini tema (server-safe): layar booth kecil dengan warna tema — latar, kartu, tombol utama, teks.
 * Warna berasal dari data tema (bukan token dashboard), jadi memakai style inline.
 */
export function ThemePreview({ colors, name, className }: { colors: ThemeColors; name?: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-lg p-3", className)}
      style={{ background: colors.background }}
    >
      <span className="absolute -right-3 -top-3 size-10 rounded-full opacity-60" style={{ background: colors.primary }} />
      <span className="absolute -bottom-4 -left-2 size-8 rotate-12 rounded-md opacity-40" style={{ background: colors.ink }} />
      <span className="relative w-4/5 rounded-md px-2 py-1.5 text-center shadow-sm" style={{ background: colors.surface, color: colors.ink }}>
        <span className="block truncate text-[11px] font-bold leading-tight">{name ?? "Ayo foto!"}</span>
        <span className="mt-0.5 block text-[9px] opacity-70">Sentuh untuk mulai</span>
      </span>
      <span className="relative rounded-full px-3 py-0.5 text-[10px] font-semibold" style={{ background: colors.primary, color: colors.surface }}>
        MULAI
      </span>
    </div>
  );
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
