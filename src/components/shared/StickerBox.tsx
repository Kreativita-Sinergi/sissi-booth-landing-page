import { cn } from "./cn";

type Shadow = "none" | "sm" | "md" | "lg";
const shadows: Record<Shadow, string> = {
  none: "",
  sm: "shadow-soft",
  md: "shadow-soft",
  lg: "shadow-lift",
};

/** Kartu: sudut membulat, garis tipis, bayangan lembut. (Nama lama dipertahankan agar pemanggil tidak berubah.) */
export function StickerBox({
  as: Tag = "div",
  shadow = "md",
  fill = "bg-white",
  className,
  children,
}: {
  as?: "div" | "article" | "li" | "section";
  shadow?: Shadow;
  /** Kelas latar, mis. `bg-canvas`. */
  fill?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn("rounded-2xl border border-edge", fill, shadows[shadow], className)}>{children}</Tag>;
}
