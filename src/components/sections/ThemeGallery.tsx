"use client";

import Image from "next/image";
import { useState } from "react";
import { themes } from "@/constants/content";
import { showcaseCategories, showcaseThemes } from "@/constants/showcase";
import { Button } from "../shared/Button";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

/** Pil filter. */
export function FilterPill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={cn("rounded-full px-4 py-2 text-sm font-medium transition-colors", on ? "bg-charcoal text-white" : "border border-edge bg-white text-subtle hover:text-fg")}
    >
      {children}
    </button>
  );
}

/** Galeri tema booth (render aplikasi asli): satu kategori sekali tampil, maks. `themes.perCategory`. */
export function ThemeGallery() {
  const cats = showcaseCategories.filter((c) => showcaseThemes.some((t) => t.category === c.slug));
  const [cat, setCat] = useState(cats[0]?.slug ?? "");
  const shown = showcaseThemes.filter((t) => t.category === cat).slice(0, themes.perCategory);
  return (
    <Section id="tema" kicker={themes.kicker} title={themes.title} body={themes.body}>
      <div role="tablist" aria-label="Kategori tema" className="mb-10 flex flex-wrap gap-2 md:justify-center">
        {cats.map((c) => (
          <FilterPill key={c.slug} on={cat === c.slug} onClick={() => setCat(c.slug)}>
            {c.name}
          </FilterPill>
        ))}
      </div>
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.slug} className="group flex flex-col gap-3">
            <div className="overflow-hidden rounded-xl border border-edge shadow-soft transition-shadow group-hover:shadow-lift">
              <Image src={`/showcase/tema/${t.slug}.webp`} alt={`Tema ${t.name}: ${t.description}`} width={960} height={600} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full" />
            </div>
            <div>
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-subtle">{t.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col items-center gap-4 text-center">
        <p className="max-w-xl font-medium">{themes.more}</p>
        <Button href={themes.moreCta.href} variant="secondary" arrow>
          {themes.moreCta.label}
        </Button>
        <p className="text-sm text-subtle">{themes.note}</p>
      </div>
    </Section>
  );
}
