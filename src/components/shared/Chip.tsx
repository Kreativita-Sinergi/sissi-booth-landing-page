import type { Accent } from "@/constants/content";
import { accentBg, accentText } from "./accent";
import { cn } from "./cn";

/** Label pil kecil (status, lencana). */
export function Chip({
  accent = "white",
  dot,
  className,
  children,
}: {
  accent?: Accent;
  dot?: Accent;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold md:text-sm",
        accent === "white" ? "border border-edge bg-white text-fg" : cn(accentBg[accent], accentText[accent]),
        className,
      )}
    >
      {dot && <span aria-hidden className={cn("size-2 rounded-full", dotBg[dot])} />}
      {children}
    </span>
  );
}

const dotBg: Record<Accent, string> = {
  pink: "bg-booth-pink",
  blue: "bg-booth-blue",
  green: "bg-booth-green",
  orange: "bg-brand",
  lilac: "bg-booth-lilac",
  yellow: "bg-booth-yellow",
  white: "bg-edge-strong",
};
