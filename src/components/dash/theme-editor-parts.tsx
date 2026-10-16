"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/components/shared/cn";
import { boothFonts, fontFamily, resolveFont } from "@/lib/dash/booth-fonts";
import { FONTS, FONT_TOKENS } from "@/lib/dash/theme-layout";
import type { ThemeBox, ThemeShadow } from "@/lib/dash/types";
import { Switch } from "./client";

/** Bagian kecil editor tema: isian warna (beralfa), geser, segmen, bayangan, kotak. */

export const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
export const MOD = isMac ? "⌘" : "Ctrl";

export const SHORTCUTS: [string, string][] = [
  [`${MOD} Z`, "Urungkan"],
  [`${MOD} ⇧ Z / ${MOD} Y`, "Ulangi"],
  [`${MOD} S`, "Simpan tema"],
  [`${MOD} C / ${MOD} X / ${MOD} V`, "Salin / potong / tempel elemen (bisa antar orientasi)"],
  [`${MOD} D`, "Gandakan elemen"],
  [`${MOD} A`, "Pilih semua elemen"],
  ["Shift + klik", "Tambah/kurangi pilihan"],
  ["Seret di area kosong", "Pilih beberapa elemen sekaligus"],
  ["Delete / Backspace", "Hapus elemen terpilih"],
  ["Panah (Shift = 10 px)", "Geser elemen"],
  [`${MOD} [ / ${MOD} ]`, "Mundur / maju satu lapisan"],
  [`${MOD} ⇧ [ / ${MOD} ⇧ ]`, "Paling belakang / paling depan"],
  [`${MOD} L`, "Kunci / buka kunci elemen"],
  [`${MOD} ⇧ H`, "Sembunyikan / tampilkan elemen (hanya di editor)"],
  ["Alt + A / D / W / S", "Rata kiri / kanan / atas / bawah"],
  ["Alt + H / V", "Rata tengah mendatar / tegak"],
  ["Shift saat tarik sudut", "Ubah ukuran proporsional"],
  ["Alt saat menyeret", "Matikan magnet"],
  ["Klik dua kali tulisan", "Ubah isi tulisan"],
  ["1 / 2", "Landscape / portrait"],
  [`${MOD} + / ${MOD} − / ${MOD} 0`, "Perbesar / perkecil / pas layar"],
  ["Esc", "Lepas pilihan"],
  ["?", "Tampilkan pintasan"],
];

export function ShortcutList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] items-center gap-x-8 text-xs">
      {SHORTCUTS.map(([k, v]) => (
        <div key={k} className="col-span-2 grid grid-cols-subgrid items-center border-b border-edge py-2 last:border-b-0">
          <dt>
            <kbd className="whitespace-nowrap rounded-md bg-canvas px-1.5 py-0.5 font-mono text-[11px] ring-1 ring-inset ring-edge">{k}</kbd>
          </dt>
          <dd className="text-subtle">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const hex6 = (c: string) => (c.length >= 7 ? c.slice(0, 7) : "#000000").toUpperCase();
const alphaOf = (c: string) => (c.length === 9 ? Math.round((parseInt(c.slice(7, 9), 16) / 255) * 100) : 100);
const withAlpha = (c: string, a: number) => (a >= 100 ? hex6(c) : hex6(c) + Math.round((a / 100) * 255).toString(16).padStart(2, "0").toUpperCase());

/** Warna #RRGGBB (+ transparansi → #RRGGBBAA bila `alpha`). */
export function ColorInput({ label, value, onChange, alpha }: { label: string; value: string; onChange: (v: string) => void; alpha?: boolean }) {
  const [text, setText] = useState(value);
  const [last, setLast] = useState(value);
  if (value !== last) {
    setLast(value);
    setText(value);
  }
  const a = alphaOf(value);
  return (
    <div className="flex min-w-0 flex-col gap-1 text-xs font-medium text-subtle">
      {label}
      <span className="flex h-9 items-center gap-2 rounded-lg border border-edge-strong bg-surface px-2 shadow-card focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/15">
        <input type="color" value={hex6(value)} onChange={(e) => onChange(withAlpha(e.target.value, a))} className="size-6 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0" aria-label={`${label} (pilih)`} />
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (/^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(e.target.value) && (alpha || e.target.value.length === 7)) {
              setLast(e.target.value.toUpperCase());
              onChange(e.target.value.toUpperCase());
            }
          }}
          className="min-w-0 flex-1 bg-transparent font-mono text-xs uppercase text-fg outline-none"
          aria-label={label}
        />
      </span>
      {alpha && (
        <span className="flex items-center gap-2">
          <input type="range" min={0} max={100} value={a} onChange={(e) => onChange(withAlpha(value, Number(e.target.value)))} className="min-w-0 flex-1 accent-[var(--color-primary)]" aria-label={`${label}: transparansi`} />
          <span className="w-9 text-right tabular-nums text-fg">{a}%</span>
        </span>
      )}
    </div>
  );
}

export function Range({ label, value, min, max, step = 1, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-subtle">
      <span className="flex justify-between">
        {label}
        <span className="tabular-nums text-fg">
          {Math.round(value * 100) / 100}
          {unit}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="accent-[var(--color-primary)]" />
    </label>
  );
}

export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: React.ReactNode; title?: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-canvas p-0.5 ring-1 ring-inset ring-edge">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          title={o.title}
          aria-label={o.title}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn("inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium", value === o.value ? "bg-surface text-fg shadow-card" : "text-subtle hover:text-fg")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-b border-edge px-4 py-4 last:border-b-0">
      <header className="flex min-h-5 items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-subtle">{title}</h3>
        {action}
      </header>
      {children}
    </section>
  );
}

const PAD = 40; // jangkauan bantalan arah (± px)

/**
 * Bayangan: sakelar + bantalan arah (seret titik = arah & jarak bayangan, seperti cahaya dari sisi seberang),
 * angka X/Y, blur, warna beralfa.
 */
export function ShadowControl({ label, value, onChange, fallback }: { label: string; value: ThemeShadow | null | undefined; onChange: (v: ThemeShadow | null) => void; fallback: string }) {
  const pad = useRef<HTMLDivElement>(null);
  const set = (ev: { clientX: number; clientY: number }) => {
    const r = pad.current!.getBoundingClientRect();
    const nx = Math.round(Math.max(-PAD, Math.min(PAD, ((ev.clientX - r.left) / r.width - 0.5) * 2 * PAD)));
    const ny = Math.round(Math.max(-PAD, Math.min(PAD, ((ev.clientY - r.top) / r.height - 0.5) * 2 * PAD)));
    onChange({ ...(value ?? { blur: 0, color: fallback, x: 0, y: 0 }), x: nx, y: ny });
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-medium text-subtle">
        {label}
        <Switch checked={!!value} onChange={(on) => onChange(on ? { x: 6, y: 6, blur: 0, color: fallback } : null)} label={label} />
      </div>
      {value && (
        <div className="flex gap-3">
          <div
            ref={pad}
            role="slider"
            aria-label={`${label}: arah`}
            aria-valuenow={value.x}
            aria-valuetext={`x ${value.x}, y ${value.y}`}
            tabIndex={0}
            className="relative size-24 shrink-0 cursor-crosshair touch-none rounded-lg bg-canvas ring-1 ring-inset ring-edge-strong"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              set(e);
            }}
            onPointerMove={(e) => e.buttons && set(e)}
            onKeyDown={(e) => {
              const d = e.shiftKey ? 5 : 1;
              const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
              if (m[e.key]) {
                e.preventDefault();
                onChange({ ...value, x: Math.max(-100, Math.min(100, value.x + m[e.key][0])), y: Math.max(-100, Math.min(100, value.y + m[e.key][1])) });
              }
            }}
          >
            <span aria-hidden className="absolute left-1/2 top-0 h-full w-px bg-edge" />
            <span aria-hidden className="absolute left-0 top-1/2 h-px w-full bg-edge" />
            <span aria-hidden className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded bg-surface ring-1 ring-edge-strong" />
            <span
              aria-hidden
              className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-white"
              style={{ left: `${50 + (Math.max(-PAD, Math.min(PAD, value.x)) / PAD) * 50}%`, top: `${50 + (Math.max(-PAD, Math.min(PAD, value.y)) / PAD) * 50}%` }}
            />
          </div>
          <div className="grid min-w-0 flex-1 grid-cols-2 content-start gap-2">
            <NumBox label="X" value={value.x} min={-100} max={100} onChange={(x) => onChange({ ...value, x })} />
            <NumBox label="Y" value={value.y} min={-100} max={100} onChange={(y) => onChange({ ...value, y })} />
            <div className="col-span-2">
              <Range label="Blur" value={value.blur} min={0} max={60} onChange={(blur) => onChange({ ...value, blur })} />
            </div>
          </div>
        </div>
      )}
      {value && <ColorInput label="Warna bayangan" value={value.color} onChange={(color) => onChange({ ...value, color })} alpha />}
    </div>
  );
}

/** Isian angka kecil (diterapkan saat sah). */
export function NumBox({ label, value, onChange, min, max }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const shown = Math.round(value * 10) / 10;
  const [text, setText] = useState(String(shown));
  const [last, setLast] = useState(shown);
  if (shown !== last) {
    setLast(shown);
    setText(String(shown));
  }
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-medium text-subtle">
      {label}
      <input
        inputMode="decimal"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const v = Number(e.target.value.replace(",", "."));
          if (e.target.value.trim() !== "" && Number.isFinite(v) && (min === undefined || v >= min) && (max === undefined || v <= max)) {
            setLast(Math.round(v * 10) / 10);
            onChange(v);
          }
        }}
        className="h-8 w-full rounded-lg border border-edge-strong bg-surface px-2 text-sm font-normal tabular-nums text-fg shadow-card outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
      />
    </label>
  );
}

/** Isian kotak: isi (boleh kosong), garis (tebal + warna), sudut/pil, jarak isi, bayangan. */
export function BoxFields({ box, onChange, pill = true, padding = true, ink }: { box: ThemeBox; onChange: (b: ThemeBox) => void; pill?: boolean; padding?: boolean; ink: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">{box.fill ? <ColorInput label="Isi" value={box.fill} onChange={(fill) => onChange({ ...box, fill })} alpha /> : <p className="text-xs font-medium text-subtle">Isi: tanpa isi (transparan)</p>}</div>
        <button type="button" onClick={() => onChange({ ...box, fill: box.fill ? "" : "#FFFFFF" })} className="h-7 shrink-0 rounded-md px-2 text-xs font-medium ring-1 ring-inset ring-edge-strong hover:bg-canvas">
          {box.fill ? "Tanpa isi" : "Beri isi"}
        </button>
      </div>
      <div className="grid grid-cols-2 items-start gap-3">
        <Range label="Garis tepi" value={box.stroke} min={0} max={20} onChange={(stroke) => onChange({ ...box, stroke })} unit=" px" />
        {box.stroke > 0 ? <ColorInput label="Warna garis" value={box.stroke_color || ink} onChange={(stroke_color) => onChange({ ...box, stroke_color })} alpha /> : <span />}
      </div>
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Range label="Sudut" value={box.radius >= 999 ? 200 : box.radius} min={0} max={200} onChange={(radius) => onChange({ ...box, radius })} unit=" px" />
        </div>
        {pill && (
          <button type="button" aria-pressed={box.radius >= 999} onClick={() => onChange({ ...box, radius: box.radius >= 999 ? 24 : 999 })} className={cn("h-7 rounded-md px-2 text-xs font-medium ring-1 ring-inset", box.radius >= 999 ? "bg-primary-soft text-primary ring-primary/30" : "text-subtle ring-edge-strong")}>
            Pil
          </button>
        )}
      </div>
      {padding && <Range label="Jarak isi kiri/kanan" value={box.padding} min={0} max={160} onChange={(p) => onChange({ ...box, padding: p })} unit=" px" />}
      <ShadowControl label="Bayangan" value={box.shadow} onChange={(shadow) => onChange({ ...box, shadow })} fallback={ink} />
    </div>
  );
}

/**
 * Pemilih font: tiap pilihan ditulis dengan hurufnya sendiri. Bila `style` diberikan, ada grup "Ikuti tema"
 * (token `@display/@heading/@body`) yang ikut berubah saat font tema diganti.
 */
export function FontPicker({ label, value, onChange, style }: { label: string; value: string; onChange: (v: string) => void; style?: ThemeFonts }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", down);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("keydown", key);
    };
  }, [open]);
  const real = resolveFont(value, style) ?? "SpaceGrotesk";
  const token = FONT_TOKENS.find((t) => t.token === value);
  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
  };
  const row = (v: string, family: string, title: string, sub?: string) => (
    <button
      key={v}
      type="button"
      role="option"
      aria-selected={value === v}
      onClick={() => pick(v)}
      className={cn("flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left hover:bg-canvas", value === v && "bg-primary-soft")}
    >
      <span className="min-w-0 truncate text-[17px] leading-tight text-fg" style={{ fontFamily: fontFamily(family) }}>
        {title}
      </span>
      {sub && <span className="shrink-0 text-[11px] text-subtle">{sub}</span>}
    </button>
  );
  return (
    <div ref={ref} className="relative flex flex-col gap-1 text-xs font-medium text-subtle">
      {label}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-edge-strong bg-surface px-3 text-left shadow-card outline-none focus-visible:border-primary"
      >
        <span className="min-w-0 truncate text-[17px] text-fg" style={{ fontFamily: fontFamily(real) }}>
          {FONTS.find((f) => f.family === real)?.label ?? real}
        </span>
        {token && <span className="shrink-0 rounded bg-primary-soft px-1.5 py-0.5 text-[10px] font-semibold text-primary">ikut tema</span>}
        <ChevronDown className="size-4 shrink-0 text-subtle" strokeWidth={2} />
      </button>
      {open && (
        <div role="listbox" className={cn(boothFonts, "absolute left-0 right-0 top-full z-30 mt-1 max-h-80 overflow-y-auto rounded-lg border border-edge bg-surface py-1 shadow-pop")}>
          {style && (
            <>
              <p className="px-3 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wide text-subtle">Ikuti tema (berubah bila font tema diganti)</p>
              {FONT_TOKENS.map((t) => row(t.token, style[t.key], t.label, FONTS.find((f) => f.family === style[t.key])?.label))}
              <p className="mt-1 border-t border-edge px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wide text-subtle">Font tetap</p>
            </>
          )}
          {FONTS.map((f) => row(f.family, f.family, f.label))}
        </div>
      )}
    </div>
  );
}

type ThemeFonts = { font_display: string; font_heading: string; font_body: string };
