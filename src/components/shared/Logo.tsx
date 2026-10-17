/* eslint-disable @next/next/no-img-element -- SVG kecil statis; next/image tidak menambah apa-apa. */
import { cn } from "./cn";

/** Logo resmi Sissi + kata "Booth". `light` = untuk latar gelap. */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2", className)}>
      <img src="/brand/sissi-logo.svg" alt="Sissi" width={99} height={32} className={cn("h-7 w-auto md:h-8", light && "brightness-0 invert")} />
      <span className={cn("text-lg font-semibold tracking-tight md:text-xl", light ? "text-white" : "text-charcoal")}>Booth</span>
    </span>
  );
}
