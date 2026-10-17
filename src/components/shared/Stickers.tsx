import type { Accent } from "@/constants/content";
import { cn } from "./cn";

const fills: Record<Accent, string> = {
  pink: "#ff5fa2",
  blue: "#3d7bff",
  green: "#3ddc84",
  orange: "#ff8a3d",
  lilac: "#b69cff",
  yellow: "#ffe24a",
  white: "#ffffff",
};

/** Titik-titik poligon bintang/ledakan dalam kotak 100×100. */
function starPoints(points: number, inner: number) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 46 : 46 * inner;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
}

/** Bintang/ledakan bergaris tebal dengan bayangan keras (hiasan). */
export function StarSticker({
  accent = "pink",
  points = 5,
  inner = 0.45,
  rotate = 12,
  className,
  children,
}: {
  accent?: Accent;
  points?: number;
  inner?: number;
  rotate?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const shape = starPoints(points, inner);
  return (
    // `relative` hanya bila pemanggil tidak menempatkannya absolut (kelas `relative` mengalahkan `absolute`).
    <div aria-hidden={!children} className={cn(/\b(absolute|fixed)\b/.test(className ?? "") ? null : "relative", className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <svg viewBox="0 0 100 100" className="size-full overflow-visible">
        <polygon points={shape} fill="#111" transform="translate(4 4)" />
        <polygon points={shape} fill={fills[accent]} stroke="#111" strokeWidth={4} strokeLinejoin="round" />
      </svg>
      {children && (
        <span className="absolute inset-[22%] flex items-center justify-center text-center font-label text-[clamp(10px,1.2vw,18px)] leading-tight uppercase">
          {children}
        </span>
      )}
    </div>
  );
}

/** Ledakan bergerigi berisi teks pendek. */
export function BurstSticker(props: Omit<React.ComponentProps<typeof StarSticker>, "points" | "inner">) {
  return <StarSticker points={14} inner={0.78} {...props} />;
}

/** Label kecil (dulu "pil stiker" miring; kini label rapi). */
export function PillSticker({
  className,
  children,
}: {
  accent?: Accent;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn("inline-block rounded-full border border-edge bg-white px-3 py-1 text-xs font-semibold text-fg shadow-soft", className)}>
      {children}
    </span>
  );
}

/** Penekanan di judul: teks berwarna oranye merek. */
export function Highlight({ className, children }: { rotate?: number; className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-block text-brand", className)}>{children}</span>;
}
