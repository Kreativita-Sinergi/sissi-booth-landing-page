import { Check } from "lucide-react";
import type { Accent } from "@/constants/content";
import { cn } from "./cn";

/** Tanda centang kecil oranye. */
export function CheckMark({ className }: { className?: string }) {
  return (
    <Check aria-hidden className={cn("mt-1 size-4 shrink-0 text-brand", className)} strokeWidth={2.5} />
  );
}

/** Lingkaran bernomor. */
export function NumberMark({ n, className }: { n: number | string; accent?: Accent; className?: string }) {
  return (
    <span className={cn("inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow-soft", className)}>
      {n}
    </span>
  );
}
