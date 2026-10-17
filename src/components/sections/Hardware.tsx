import { Camera, Laptop, Printer, Ruler } from "lucide-react";
import { type HardwareIcon, hardware } from "@/constants/content";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

const icons: Record<HardwareIcon, typeof Laptop> = { laptop: Laptop, camera: Camera, printer: Printer, paper: Ruler };

/** Perangkat yang didukung: laptop/PC, kamera, printer, ukuran kertas. */
export function Hardware() {
  return (
    <Section id="perangkat" kicker={hardware.kicker} title={hardware.title}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hardware.items.map((h) => {
          const Icon = icons[h.icon];
          return (
            <StickerBox as="li" key={h.title} className="flex flex-col gap-4 p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon aria-hidden className="size-5" strokeWidth={2} />
              </span>
              <h3 className="text-lg font-bold">{h.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {h.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-subtle">
                    <CheckMark className="size-5" />
                    {p}
                  </li>
                ))}
              </ul>
            </StickerBox>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-sm text-subtle">{hardware.note}</p>
    </Section>
  );
}
