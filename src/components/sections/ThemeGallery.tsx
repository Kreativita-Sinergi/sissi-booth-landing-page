"use client";

import Image from "next/image";
import { useState } from "react";
import { themes } from "@/constants/content";
import { showcaseCategories, showcaseThemes } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

const FIRST = 9;

/** Galeri tema booth (render aplikasi asli) dengan filter kategori. */
export function ThemeGallery() {
  const [cat, setCat] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const list = showcaseThemes.filter((t) => cat === null || t.category === cat);
  const shown = all || cat !== null ? list : list.slice(0, FIRST);
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="tema" tone="white" kicker={themes.kicker} kickerAccent="pink" title={themes.title}>
      <p className="-mt-6 mb-8 max-w-3xl text-lg font-bold md:mx-auto md:text-center">{themes.body}</p>
      <div role="tablist" aria-label="Kategori tema" className="mb-8 flex flex-wrap gap-2 md:justify-center">
        {[{ slug: null, name: themes.all }, ...showcaseCategories].map((c) => {
          const on = cat === c.slug;
          return (
            <button
              key={c.slug ?? "all"}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setCat(c.slug)}
              className={cn(
                "rounded-full border-[3px] border-ink px-4 py-1.5 font-label text-sm transition-transform hover:-translate-y-0.5",
                on ? "bg-ink text-booth-yellow" : "bg-white",
              )}
            >
              {c.name}
            </button>
          );
        })}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.slug} className="group flex flex-col gap-3">
            <div className="overflow-hidden rounded-2xl border-[3px] border-ink bg-ink shadow-hard transition-transform group-hover:-translate-y-1">
              <Image src={`/showcase/tema/${t.slug}.webp`} alt={`Tema ${t.name}: ${t.description}`} width={960} height={600} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full" />
            </div>
            <div className="flex items-baseline justify-between gap-3 px-1">
              <p className="font-label text-lg">{t.name}</p>
              <p className="shrink-0 text-sm font-bold text-muted">{name(t.category)}</p>
            </div>
          </li>
        ))}
      </ul>
      {!all && cat === null && list.length > FIRST && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="h-14 rounded-2xl border-[3px] border-ink bg-booth-yellow px-6 font-label shadow-hard-sm hover:-translate-y-0.5">
            {`${themes.all} ${list.length} ${themes.countLabel}`}
          </button>
        </div>
      )}
      <p className="mt-8 text-center text-sm font-bold text-muted">{themes.note}</p>
    </Section>
  );
}
