"use client";

import Image from "next/image";
import { useState } from "react";
import { templates } from "@/constants/content";
import { showcaseCategories, showcaseTemplates } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

const FIRST = 10;

/** Galeri template cetak (diisi foto contoh) dengan filter ukuran kertas. */
export function TemplateGallery() {
  const [size, setSize] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const list = showcaseTemplates.filter((t) => size === null || t.format === size);
  const shown = all ? list : list.slice(0, FIRST);
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="template" tone="paper" kicker={templates.kicker} kickerAccent="blue" title={templates.title}>
      <p className="-mt-6 mb-8 max-w-3xl text-lg font-bold md:mx-auto md:text-center">{templates.body}</p>
      <div role="tablist" aria-label="Ukuran kertas" className="mb-10 flex flex-wrap gap-2 md:justify-center">
        {[null, ...templates.sizes].map((s) => {
          const on = size === s;
          return (
            <button
              key={s ?? "all"}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setSize(s)}
              className={cn("rounded-full border-[3px] border-ink px-4 py-1.5 font-label text-sm hover:-translate-y-0.5", on ? "bg-ink text-booth-yellow" : "bg-white")}
            >
              {s ?? templates.all}
            </button>
          );
        })}
      </div>
      <ul className="flex flex-wrap items-end justify-center gap-x-6 gap-y-10">
        {shown.map((t, i) => {
          const strip = t.format.startsWith("Strip");
          return (
            <li key={t.id} className={cn("flex flex-col items-center gap-3", strip ? "w-[104px] md:w-[120px]" : "w-[208px] md:w-[240px]")}>
              <Image
                src={`/showcase/template/${t.id}.webp`}
                alt={`Template ${t.name} (${t.format}, ${t.photos} foto)`}
                width={520}
                height={strip ? 1560 : 780}
                sizes={strip ? "120px" : "240px"}
                className={cn("h-auto w-full rounded-sm border-[3px] border-ink shadow-hard", i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]")}
              />
              <div className="text-center">
                <p className="font-label text-sm leading-tight">{t.name}</p>
                <p className="text-xs font-bold text-muted">
                  {t.format} · {name(t.category)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {!all && list.length > FIRST && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="h-14 rounded-2xl border-[3px] border-ink bg-booth-yellow px-6 font-label shadow-hard-sm hover:-translate-y-0.5">
            {`${templates.all} · ${list.length} ${templates.countLabel}`}
          </button>
        </div>
      )}
      <p className="mt-10 text-center text-sm font-bold text-muted">{templates.paper}</p>
    </Section>
  );
}
