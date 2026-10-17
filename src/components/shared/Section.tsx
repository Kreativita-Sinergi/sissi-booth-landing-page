import { Container } from "./Container";
import { cn } from "./cn";

type Tone = "yellow" | "white" | "paper" | "ink" | "lilac" | "pink" | "blue";
const tones: Record<Tone, string> = {
  white: "bg-white",
  paper: "bg-canvas",
  yellow: "bg-canvas",
  lilac: "bg-canvas",
  pink: "bg-canvas",
  blue: "bg-canvas",
  ink: "bg-charcoal text-white",
};

/** Bagian halaman: latar, jarak baku, judul + kicker opsional. */
export function Section({
  id,
  tone = "white",
  kicker,
  title,
  body,
  align = "center",
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  kicker?: string;
  /** Tidak dipakai lagi (gaya lama); dibiarkan agar pemanggil tetap valid. */
  kickerAccent?: string;
  title?: React.ReactNode;
  body?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  children: React.ReactNode;
}) {
  const dark = tone === "ink";
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 md:py-24", tones[tone], className)}>
      <Container>
        {(kicker || title) && (
          <header className={cn("mb-10 flex max-w-3xl flex-col gap-3 md:mb-14", align === "center" && "md:mx-auto md:items-center md:text-center")}>
            {kicker && <p className={cn("text-sm font-semibold uppercase tracking-wider", dark ? "text-brand" : "text-brand")}>{kicker}</p>}
            {title && <h2 className="text-3xl font-bold tracking-tight md:text-5xl md:leading-[1.1]">{title}</h2>}
            {body && <p className={cn("text-base md:text-lg", dark ? "text-white/70" : "text-subtle")}>{body}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
