"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { faq } from "@/constants/content";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

/**
 * Akordeon FAQ (satu terbuka). Buka/tutup dianimasikan lewat transisi
 * `grid-template-rows` 0fr → 1fr agar tinggi jawaban tak perlu diukur.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tone="paper" kicker={faq.kicker} title={faq.title}>
      <div className="mx-auto flex max-w-[860px] flex-col gap-3">
        {faq.items.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div
              key={q}
              className={cn("rounded-2xl border border-edge bg-white transition-shadow duration-300", isOpen ? "shadow-lift" : "shadow-soft")}
            >
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-base font-semibold md:px-6 md:text-lg"
                >
                  {q}
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full transition duration-300",
                      isOpen ? "rotate-45 bg-brand text-white" : "bg-canvas text-subtle",
                    )}
                  >
                    <Plus aria-hidden className="size-4" strokeWidth={2.5} />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                inert={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-6 leading-relaxed text-subtle md:px-6">
                    {a}
                    {faq.links[q] && (
                      <>
                        {" "}
                        <a href={faq.links[q].href} className="font-semibold text-brand hover:underline">
                          {faq.links[q].label} →
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
