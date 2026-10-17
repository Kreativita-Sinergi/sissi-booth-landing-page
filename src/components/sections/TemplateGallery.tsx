import Image from "next/image";
import { templates } from "@/constants/content";
import { showcaseCategories, showcaseTemplates } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

/** Galeri semua template cetak (diisi foto contoh), semua ukuran sekaligus. */
export function TemplateGallery() {
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="template" tone="paper" kicker={templates.kicker} title={templates.title} body={templates.body}>
      <ul className="flex flex-wrap items-end justify-center gap-x-8 gap-y-10">
        {showcaseTemplates.map((t) => {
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
      <p className="mt-12 text-center text-sm text-subtle">{templates.paper}</p>
    </Section>
  );
}
