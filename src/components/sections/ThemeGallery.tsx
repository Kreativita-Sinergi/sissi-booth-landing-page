import Image from "next/image";
import { themes } from "@/constants/content";
import { showcaseCategories, showcaseThemes } from "@/constants/showcase";
import { Button } from "../shared/Button";
import { Section } from "../shared/Section";

/** Galeri tema booth (render aplikasi asli): 9 tema pilihan dari kategori berbeda. */
export function ThemeGallery() {
  const shown = themes.picks.map((slug) => showcaseThemes.find((t) => t.slug === slug)).filter((t) => t !== undefined);
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="tema" kicker={themes.kicker} title={themes.title} body={themes.body}>
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.slug} className="group flex flex-col gap-3">
            <div className="overflow-hidden rounded-xl border border-edge shadow-soft transition-shadow group-hover:shadow-lift">
              <Image src={`/showcase/tema/${t.slug}.webp`} alt={`Tema ${t.name}: ${t.description}`} width={960} height={600} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full" />
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-semibold">{t.name}</p>
              <p className="shrink-0 text-sm text-subtle">{name(t.category)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl font-medium">{themes.more}</p>
        <Button href={themes.moreCta.href} variant="secondary" arrow>
          {themes.moreCta.label}
        </Button>
      </div>
    </Section>
  );
}
