import { LayoutGrid, PenTool, Sparkles } from "lucide-react";
import { type WayIcon, ways } from "@/constants/content";
import { accentBg, accentText } from "../shared/accent";
import { Button } from "../shared/Button";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

const icons: Record<WayIcon, typeof LayoutGrid> = { catalog: LayoutGrid, diy: PenTool, custom: Sparkles };

/** Tiga cara punya tampilan sendiri: katalog, bikin sendiri, request custom. */
export function Ways() {
  return (
    <Section id="custom" tone="yellow" kicker={ways.kicker} kickerAccent="white" title={ways.title}>
      <ul className="grid gap-8 md:grid-cols-3">
        {ways.items.map((w, i) => {
          const Icon = icons[w.icon];
          return (
            <StickerBox as="li" key={w.title} className={cn("flex flex-col gap-4 p-7", i === 1 && "md:-translate-y-4")}>
              <span className={cn("flex size-16 items-center justify-center rounded-2xl border-[3px] border-ink shadow-hard-sm", accentBg[w.accent], accentText[w.accent])}>
                <Icon aria-hidden className="size-8" strokeWidth={2.5} />
              </span>
              <h3 className="font-display text-3xl leading-none">{w.title}</h3>
              <p className="text-base font-bold leading-relaxed">{w.body}</p>
              {w.cta && (
                <div className="mt-auto pt-2">
                  <Button href={w.cta.href} arrow>
                    {w.cta.label}
                  </Button>
                </div>
              )}
            </StickerBox>
          );
        })}
      </ul>
    </Section>
  );
}
