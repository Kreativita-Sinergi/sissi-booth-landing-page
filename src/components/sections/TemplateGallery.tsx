import Image from "next/image";
import { templates } from "@/constants/content";
import { showcaseCategories, showcaseTemplates } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

/** Galeri template cetak pilihan (diisi foto contoh), strip & 4R bercampur. */
export function TemplateGallery() {
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  const shown = templates.picks.map((n) => showcaseTemplates.find((t) => t.name === n)).filter((t) => t !== undefined);
  return (
    <Section id="template" tone="paper" kicker={templates.kicker} title={templates.title} body={templates.body}>
      <ul className="flex flex-wrap items-end justify-center gap-x-8 gap-y-10">
        {shown.map((t) => {
          const strip = t.format.startsWith("Strip");
          return (
            <li key={t.id} className={cn("flex flex-col items-center gap-3", strip ? "w-[100px] md:w-[116px]" : "w-[200px] md:w-[232px]")}>
              {/* Cetakan = kertas foto: bayangan tipis saja. */}
              <Image
                src={`/showcase/template/${t.id}.webp`}
                alt={`Template ${t.name} (${t.format}, ${t.photos} foto)`}
                width={520}
                height={strip ? 1560 : 780}
                sizes={strip ? "116px" : "232px"}
                className="h-auto w-full rounded-[3px] shadow-soft ring-1 ring-black/5"
              />
              <div className="text-center">
                <p className="text-sm font-semibold leading-tight">{t.name}</p>
                <p className="text-xs text-subtle">
                  {t.format} · {name(t.category)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-12 flex flex-col items-center gap-2 text-center">
        <p className="max-w-xl font-medium">{templates.more}</p>
        <p className="text-sm text-subtle">{templates.paper}</p>
      </div>
    </Section>
  );
}
