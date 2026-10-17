import { Camera, Frame, LayoutGrid, Printer, Repeat, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { features, type FeatureIcon } from "@/constants/content";
import { accentBg, accentText } from "../shared/accent";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

const icons: Record<FeatureIcon, LucideIcon> = { camera: Camera, layout: LayoutGrid, printer: Printer, gif: Repeat, frame: Frame };

/** Susunan bento: satu kartu besar (layar Hias) + kartu fitur. */
export function Features() {
  const { hero, items } = features;
  return (
    <Section id="fitur" tone="paper" kicker={features.kicker} title={features.title}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StickerBox as="li" className="flex flex-col gap-5 p-6 md:col-span-2 md:p-8 lg:row-span-2">
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">{hero.title}</h3>
            <p className="mt-2 max-w-[520px] text-subtle">{hero.body}</p>
          </div>
          <Image src={hero.image} alt={hero.alt} width={1440} height={900} sizes="(min-width: 1024px) 720px, 90vw" className="mt-auto h-auto w-full rounded-xl border border-edge" />
        </StickerBox>
        {items.map((f) => {
          const Icon = icons[f.icon];
          return (
            <StickerBox as="li" key={f.title} className="flex flex-col gap-3 p-6">
              <span className={cn("flex size-11 items-center justify-center rounded-xl", accentBg[f.accent === "white" ? "orange" : f.accent], accentText[f.accent === "white" ? "orange" : f.accent])}>
                <Icon aria-hidden className="size-5" strokeWidth={2} />
              </span>
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="text-subtle">{f.body}</p>
            </StickerBox>
          );
        })}
      </ul>
    </Section>
  );
}
