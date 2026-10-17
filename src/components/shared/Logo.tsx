/* eslint-disable @next/next/no-img-element -- SVG kecil statis; next/image tidak menambah apa-apa. */
import { cn } from "./cn";

/** Logo resmi Sissi (ukuran sama dengan sissi.id) + kata "Booth". `light` = versi terang untuk latar gelap. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5", className)}>
      <img src={light ? "/brand/sissi-logo-light.svg" : "/brand/sissi-logo.svg"} alt="Sissi" width={99} height={32} className="h-6 w-auto" />
      <span className={cn("text-[15px] font-medium leading-none", light ? "text-white/80" : "text-subtle")}>Booth</span>
    </span>
  );
}
