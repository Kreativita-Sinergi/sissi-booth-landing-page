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
    <Section id="custom" kicker={ways.kicker} title={ways.title}>
      <ul className="grid gap-6 md:grid-cols-3">
        {ways.items.map((w) => {
          const Icon = icons[w.icon];
          return (
            <StickerBox as="li" key={w.title} className="flex flex-col gap-4 p-7">
              <span className={cn("flex size-12 items-center justify-center rounded-xl", accentBg[w.accent], accentText[w.accent])}>
                <Icon aria-hidden className="size-6" strokeWidth={2} />
              </span>
              <h3 className="text-xl font-bold">{w.title}</h3>
              <p className="leading-relaxed text-subtle">{w.body}</p>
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
