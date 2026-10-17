import { Check } from "lucide-react";
import type { Accent } from "@/constants/content";
import { cn } from "./cn";

/** Lingkaran centang (oranye lembut). */
export function CheckMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand", className)}>
      <Check aria-hidden className="size-3.5" strokeWidth={3} />
    </span>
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
