import Image from "next/image";
import { features } from "@/constants/content";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

/** Satu kartu besar (layar Hias) + deretan fitur singkat. */
export function Features() {
  const { hero, items } = features;
  return (
    <Section id="fitur" tone="paper" kicker={features.kicker} title={features.title}>
      <StickerBox className="grid items-center gap-8 p-6 md:grid-cols-[1fr_1.5fr] md:p-8">
        <div>
          <h3 className="text-2xl font-bold md:text-3xl">{hero.title}</h3>
          <p className="mt-2 text-subtle">{hero.body}</p>
        </div>
        <Image src={hero.image} alt={hero.alt} width={1440} height={900} sizes="(min-width: 1024px) 680px, 90vw" className="h-auto w-full rounded-xl border border-edge" />
      </StickerBox>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((f) => (
          <li key={f.title} className="flex flex-col gap-2 border-t-2 border-brand pt-4">
            <h3 className="font-bold">{f.title}</h3>
            <p className="text-sm text-subtle">{f.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
