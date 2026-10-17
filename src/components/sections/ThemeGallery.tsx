"use client";

import Image from "next/image";
import { useState } from "react";
import { themes } from "@/constants/content";
import { showcaseCategories, showcaseThemes } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

const FIRST = 9;

/** Pil filter (galeri tema & template). */
export function FilterPill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-colors",
        on ? "bg-charcoal text-white" : "border border-edge bg-white text-subtle hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

/** Galeri tema booth (render aplikasi asli) dengan filter kategori. */
export function ThemeGallery() {
  const [cat, setCat] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const list = showcaseThemes.filter((t) => cat === null || t.category === cat);
  const shown = all || cat !== null ? list : list.slice(0, FIRST);
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="tema" kicker={themes.kicker} title={themes.title} body={themes.body}>
      <div role="tablist" aria-label="Kategori tema" className="mb-10 flex flex-wrap gap-2 md:justify-center">
        {[{ slug: null, name: themes.all }, ...showcaseCategories].map((c) => (
          <FilterPill key={c.slug ?? "all"} on={cat === c.slug} onClick={() => setCat(c.slug)}>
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
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-semibold">{t.name}</p>
              <p className="shrink-0 text-sm text-subtle">{name(t.category)}</p>
            </div>
          </li>
        ))}
      </ul>
      {!all && cat === null && list.length > FIRST && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="h-11 rounded-xl border border-edge-strong bg-white px-5 text-sm font-semibold shadow-soft hover:bg-canvas">
            {`Lihat ${themes.all.toLowerCase()} ${list.length} ${themes.countLabel}`}
          </button>
        </div>
      )}
      <p className="mt-8 text-center text-sm text-subtle">{themes.note}</p>
    </Section>
  );
}
