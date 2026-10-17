"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Hand, Heart, Play, Sparkles, Star } from "lucide-react";
import { cn } from "@/components/shared/cn";
import { boothFonts, fontFamily } from "@/lib/dash/booth-fonts";
import { CANVAS, CONSENT_TEXT, autoPortrait, fillText, isVisible, type Orientation, type PreviewMode } from "@/lib/dash/theme-layout";
import type { Theme, ThemeBox, ThemeElement, ThemeIcon, ThemeLayout, ThemeShadow, ThemeStyle } from "@/lib/dash/types";

/**
 * Penggambar Layar tunggu dari data tema (api.md §9.1a) — meniru tampilan aplikasi booth. Warna = data tema → style
 * inline. Dipakai kartu katalog & kanvas editor.
 */

export type RenderCtx = { assets: Record<string, string>; style?: ThemeStyle };

const radiusCss = (r: number) => (r >= 999 ? 9999 : r);
const shadowCss = (s: ThemeShadow | null | undefined) => (s ? `${s.x}px ${s.y}px ${s.blur}px ${s.color}` : undefined);

export function boxCss(b: ThemeBox | null | undefined): React.CSSProperties {
  if (!b) return {};
  return {
    background: b.fill || undefined,
    border: b.stroke > 0 ? `${b.stroke}px solid ${b.stroke_color}` : undefined,
    borderRadius: radiusCss(b.radius),
    boxShadow: shadowCss(b.shadow),
  };
}

function textCss(e: ThemeElement, style?: ThemeStyle): React.CSSProperties {
  const stroke = e.text_stroke && e.text_stroke.width > 0 ? e.text_stroke : null;
  return {
    fontFamily: fontFamily(e.font, style),
    fontSize: e.size,
    fontWeight: e.weight ?? 400,
    fontStyle: e.italic ? "italic" : undefined,
    letterSpacing: e.spacing ? `${e.spacing}px` : undefined,
    color: e.color,
    textAlign: e.align ?? "center",
    lineHeight: e.line ? e.line : (e.size ?? 0) >= 48 ? 1 : 1.3,
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
    WebkitTextStroke: stroke ? `${stroke.width}px ${stroke.color}` : undefined,
    paintOrder: stroke ? "stroke fill" : undefined,
    textShadow: shadowCss(e.text_shadow),
  };
}

/** Ikon tombol (nama sama dengan lucide di aplikasi). */
export const ICONS: Record<Exclude<ThemeIcon, "">, typeof ArrowRight> = { "arrow-right": ArrowRight, camera: Camera, play: Play, sparkles: Sparkles, heart: Heart, star: Star, hand: Hand };

const justify = { left: "flex-start", center: "center", right: "flex-end" } as const;

function starPath(cx: number, cy: number, r: number, points: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(2)},${(cy + Math.sin(a) * rad).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

function shapePath(shape: string, w: number, h: number, stroke: number, radius: number) {
  const s = stroke / 2;
  switch (shape) {
    case "star":
      return starPath(w / 2, h / 2, Math.min(w, h) / 2 - stroke, 5, 0.45);
    case "burst":
      return starPath(w / 2, h / 2, Math.min(w, h) / 2 - stroke, 14, 0.78);
    case "circle":
      return `M${w / 2},${s}A${w / 2 - s},${h / 2 - s} 0 1 1 ${w / 2 - 0.01},${s}Z`;
    case "heart": {
      const x = (v: number) => s + (v / 100) * (w - stroke);
      const y = (v: number) => s + (v / 100) * (h - stroke);
      return `M${x(50)},${y(92)}C${x(18)},${y(70)} ${x(0)},${y(50)} ${x(0)},${y(30)}C${x(0)},${y(12)} ${x(14)},${y(2)} ${x(28)},${y(2)}C${x(39)},${y(2)} ${x(46)},${y(9)} ${x(50)},${y(18)}C${x(54)},${y(9)} ${x(61)},${y(2)} ${x(72)},${y(2)}C${x(86)},${y(2)} ${x(100)},${y(12)} ${x(100)},${y(30)}C${x(100)},${y(50)} ${x(82)},${y(70)} ${x(50)},${y(92)}Z`;
    }
    default: {
      const r = Math.min(radiusCss(radius), Math.min(w, h) / 2);
      return `M${s + r},${s}H${w - s - r}A${r},${r} 0 0 1 ${w - s},${s + r}V${h - s - r}A${r},${r} 0 0 1 ${w - s - r},${h - s}H${s + r}A${r},${r} 0 0 1 ${s},${h - s - r}V${s + r}A${r},${r} 0 0 1 ${s + r},${s}Z`;
    }
  }
}

function Shape({ e, style }: { e: ThemeElement; style?: ThemeStyle }) {
  const b = e.box ?? { fill: "#FF5FA2", stroke: 4, stroke_color: "#111111", radius: 0, padding: 0, shadow: null };
  const d = shapePath(e.shape ?? "star", e.w, e.h, b.stroke, b.radius);
  const sh = b.shadow;
  return (
    <>
      <svg width={e.w} height={e.h} viewBox={`0 0 ${e.w} ${e.h}`} className="absolute inset-0 overflow-visible">
        {sh && <path d={d} fill={sh.color} transform={`translate(${sh.x} ${sh.y})`} style={sh.blur > 0 ? { filter: `blur(${sh.blur / 2}px)` } : undefined} />}
        <path d={d} fill={b.fill || "none"} stroke={b.stroke > 0 ? b.stroke_color : "none"} strokeWidth={b.stroke} strokeLinejoin="round" />
      </svg>
      {e.text && (
        <div className="absolute flex items-center justify-center" style={{ inset: e.w * 0.2, ...textCss(e, style) }}>
          {fillText(e.text)}
        </div>
      )}
    </>
  );
}

/** Isi satu kotak foto contoh. */
function SlotFill({ photo, ink, url }: { photo: string; ink: string; url?: string }) {
  if (photo === "image")
    // eslint-disable-next-line @next/next/no-img-element
    return url ? <img src={url} alt="" draggable={false} className="absolute inset-0 size-full object-cover" /> : <span className="absolute inset-0 flex items-center justify-center" style={{ color: ink, opacity: 0.5 }}><Camera style={{ width: "30%", height: "30%" }} strokeWidth={2} /></span>;
  if (photo === "plain") return null;
  if (photo === "camera")
    return (
      <span className="absolute inset-0 flex items-center justify-center" style={{ color: ink, opacity: 0.75 }}>
        <Camera style={{ width: "34%", height: "34%" }} strokeWidth={2.2} />
      </span>
    );
  if (photo === "smile")
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-[12%] size-[76%]" aria-hidden>
        <circle cx="50" cy="50" r="38" fill="#FFE24A" stroke={ink} strokeWidth="5" />
        <circle cx="37" cy="42" r="5" fill={ink} />
        <circle cx="63" cy="42" r="5" fill={ink} />
        <path d="M32 58 Q50 76 68 58" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  return (
    <>
      {/* Ukuran dari tinggi kotak (kotak mendatar tidak membuat siluet raksasa); dibatasi lebar kotak tegak. */}
      <span className="absolute left-1/2 top-[22%] aspect-square h-[24%] max-h-[26cqw] -translate-x-1/2 rounded-full" style={{ background: ink }} />
      <span className="absolute -bottom-[22%] left-1/2 aspect-square h-[62%] max-h-[66cqw] -translate-x-1/2 rounded-full" style={{ background: ink }} />
    </>
  );
}

/** Contoh foto: strip tegak, kisi 2 kolom (4R), mendatar, atau polaroid. */
function Strip({ e, ink, assets }: { e: ThemeElement; ink: string; assets: Record<string, string> }) {
  const frame = e.frame ?? "strip";
  const s = frame === "strip" ? Math.min(e.w / 260, e.h / 780) : Math.min(e.w, e.h) / 360;
  const colors = e.colors?.length ? e.colors : ["#FF5FA2"];
  const photo = e.photo ?? "camera";
  const imgs = (e.images ?? []).map((id) => assets[id]).filter(Boolean);
  const polaroid = frame === "polaroid";
  // Kisi 2×2 selalu 4 kotak (sama dengan aplikasi): warna diulang bila kurang.
  const fill = frame === "grid" && colors.length < 4 ? [0, 1, 2, 3].map((i) => colors[i % colors.length]) : colors;
  const slots = (polaroid ? colors.slice(0, 1) : fill).map((c, i) => (
    <div key={i} className="relative min-h-0 min-w-0 overflow-hidden [container-type:size]" style={{ background: c, borderRadius: polaroid ? 4 * s : 8 * s, border: `${Math.max(2, 3 * s)}px solid ${ink}`, flex: frame === "grid" ? undefined : 1 }}>
      <SlotFill photo={photo} ink={ink} url={imgs.length ? imgs[i % imgs.length] : undefined} />
    </div>
  ));
  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden bg-white"
      style={{ borderRadius: polaroid ? 6 * s : 12 * s, border: `${Math.max(3, 5 * s)}px solid ${ink}`, boxShadow: `${Math.max(4, 10 * s)}px ${Math.max(4, 10 * s)}px 0 ${ink}`, padding: 16 * s, gap: 12 * s }}
    >
      {frame === "grid" ? (
        <div className="grid min-h-0 flex-1 grid-cols-2" style={{ gap: 12 * s, gridAutoRows: "1fr" }}>
          {slots}
        </div>
      ) : (
        <div className={cn("flex min-h-0 flex-1", frame === "landscape" ? "flex-row" : "flex-col")} style={{ gap: 12 * s }}>
          {slots}
        </div>
      )}
      <div
        className="flex shrink-0 items-center justify-center"
        style={
          polaroid
            ? { height: e.h * 0.2, fontFamily: fontFamily("Caveat"), fontSize: e.w * 0.09, color: ink, whiteSpace: "nowrap" }
            : { height: 42 * s, fontFamily: fontFamily("ArchivoBlack"), fontSize: 17 * s, color: ink, whiteSpace: "nowrap" }
        }
      >
        {e.text}
      </div>
    </div>
  );
}

/** Isi satu elemen (tanpa posisi). */
export function ElementBody({ e, ctx }: { e: ThemeElement; ctx: RenderCtx }) {
  switch (e.type) {
    case "text":
    case "consent":
      return (
        <div className="absolute inset-0 flex items-center" style={{ justifyContent: justify[e.align ?? "center"], ...boxCss(e.box), padding: e.box ? `0 ${e.box.padding}px` : 0 }}>
          <span className="w-full" style={textCss(e, ctx.style)}>
            {e.type === "consent" ? CONSENT_TEXT : fillText(e.text ?? "")}
          </span>
        </div>
      );
    case "button": {
      const Icon = e.icon ? ICONS[e.icon] : null;
      const icon = Icon && <Icon style={{ width: "1.1em", height: "1.1em", flexShrink: 0 }} strokeWidth={3} />;
      return (
        <div className="absolute inset-0 flex items-center gap-[0.5em]" style={{ justifyContent: justify[e.align ?? "center"], ...boxCss(e.box), ...textCss(e, ctx.style), padding: `0 ${e.box?.padding ?? 0}px`, whiteSpace: "nowrap" }}>
          {e.icon_pos === "left" && icon}
          {fillText(e.text ?? "")}
          {e.icon_pos !== "left" && icon}
        </div>
      );
    }
    case "image": {
      const url = e.asset_id ? ctx.assets[e.asset_id] : undefined;
      // eslint-disable-next-line @next/next/no-img-element
      return url ? <img src={url} alt="" draggable={false} className="absolute inset-0 size-full object-contain" /> : <div className="absolute inset-0 bg-black/10" />;
    }
    case "shape":
      return <Shape e={e} style={ctx.style} />;
    case "strip":
      return <Strip e={e} ink={e.color ?? "#111111"} assets={ctx.assets} />;
  }
}

export function elementStyle(e: ThemeElement): React.CSSProperties {
  return { left: e.x, top: e.y, width: e.w, height: e.h, transform: e.rotation ? `rotate(${e.rotation}deg)` : undefined, opacity: e.opacity ?? undefined };
}

/** Latar + semua elemen dalam piksel kanvas (belum diskalakan). */
export function LayoutLayer({ layout, ctx, preview, o, hidden }: { layout: ThemeLayout; ctx: RenderCtx; preview: PreviewMode; o: Orientation; hidden?: Set<string> }) {
  const c = CANVAS[o];
  const bg = layout.background;
  const img = bg.image ? ctx.assets[bg.image] : undefined;
  return (
    <div className={cn("absolute left-0 top-0 overflow-hidden", boothFonts)} style={{ width: c.w, height: c.h, background: bg.color }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {img && <img src={img} alt="" draggable={false} className="absolute inset-0 size-full" style={{ objectFit: bg.fit }} />}
      {layout.elements
        .filter((e) => isVisible(e, preview) && !hidden?.has(e.id))
        .map((e) => (
          <div key={e.id} className="absolute" style={elementStyle(e)}>
            <ElementBody e={e} ctx={ctx} />
          </div>
        ))}
    </div>
  );
}

/** Kotak berskala: anak digambar pada ukuran kanvas lalu diperkecil selebar wadah. */
export function Scaled({ o, className, children }: { o: Orientation; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const c = CANVAS[o];
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / c.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [c.w]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)} style={{ aspectRatio: `${c.w} / ${c.h}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: c.w, height: c.h, transform: `scale(${k})`, visibility: k ? "visible" : "hidden" }}>
        {children}
      </div>
    </div>
  );
}

/** Gambar kecil Layar tunggu sebuah tema (kartu katalog, pilihan tema booth). */
export function ThemeThumb({ theme, o = "landscape", preview = { mode: "kiosk", gif: true }, className = "w-full" }: { theme: Pick<Theme, "attract" | "assets" | "style">; o?: Orientation; preview?: PreviewMode; className?: string }) {
  const layout = o === "landscape" ? theme.attract.landscape : (theme.attract.portrait ?? autoPortrait(theme.attract.landscape));
  return (
    <Scaled o={o} className={className}>
      <LayoutLayer layout={layout} ctx={{ assets: theme.assets, style: theme.style }} preview={preview} o={o} />
    </Scaled>
  );
}
