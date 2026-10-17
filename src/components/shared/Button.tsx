import { ArrowRight } from "lucide-react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "success" | "soft";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-soft hover:bg-brand-hover",
  secondary: "border border-edge-strong bg-white text-fg shadow-soft hover:bg-canvas",
  success: "bg-[#25D366] text-white shadow-soft hover:brightness-95",
  soft: "bg-brand-soft text-brand-ink hover:bg-brand/15",
};
const sizes = {
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-12 md:h-14 px-6 md:px-7 text-base rounded-xl",
};

/** Tautan berbentuk tombol. */
export function Button({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 shrink-0" strokeWidth={2.5} />}
    </a>
  );
}
