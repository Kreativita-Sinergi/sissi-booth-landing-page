"use client";

import Image from "next/image";
import { useState } from "react";
import { templates } from "@/constants/content";
import { showcaseCategories, showcaseTemplates } from "@/constants/showcase";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { FilterPill } from "./ThemeGallery";

const FIRST = 10;

/** Galeri template cetak (diisi foto contoh) dengan filter ukuran kertas. */
export function TemplateGallery() {
  const [size, setSize] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const list = showcaseTemplates.filter((t) => size === null || t.format === size);
  const shown = all ? list : list.slice(0, FIRST);
  const name = (slug: string) => showcaseCategories.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <Section id="template" tone="paper" kicker={templates.kicker} title={templates.title} body={templates.body}>
      <div role="tablist" aria-label="Ukuran kertas" className="mb-12 flex flex-wrap gap-2 md:justify-center">
        {[null, ...templates.sizes].map((s) => (
          <FilterPill key={s ?? "all"} on={size === s} onClick={() => setSize(s)}>
            {s ?? templates.all}
          </FilterPill>
        ))}
      </div>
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
      {!all && list.length > FIRST && (
        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="h-11 rounded-xl border border-edge-strong bg-white px-5 text-sm font-semibold shadow-soft hover:bg-canvas">
            {`Lihat semua ${list.length} ${templates.countLabel}`}
          </button>
        </div>
      )}
      <p className="mt-10 text-center text-sm text-subtle">{templates.paper}</p>
    </Section>
  );
}
