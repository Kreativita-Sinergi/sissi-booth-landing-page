import { Camera, Laptop, Printer, Ruler } from "lucide-react";
import { type HardwareIcon, hardware } from "@/constants/content";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

const icons: Record<HardwareIcon, typeof Laptop> = { laptop: Laptop, camera: Camera, printer: Printer, paper: Ruler };

/** Perangkat yang didukung: laptop/PC, kamera, printer, ukuran kertas. */
export function Hardware() {
  return (
    <Section id="perangkat" tone="white" kicker={hardware.kicker} kickerAccent="orange" title={hardware.title}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hardware.items.map((h) => {
          const Icon = icons[h.icon];
          return (
            <StickerBox as="li" key={h.title} shadow="sm" className="flex flex-col gap-4 p-6">
              <Icon aria-hidden className="size-10" strokeWidth={2.2} />
              <h3 className="font-label text-xl">{h.title}</h3>
              <ul className="flex flex-col gap-2">
                {h.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm font-bold">
                    <CheckMark className="size-7 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </StickerBox>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-sm font-bold text-muted">{hardware.note}</p>
    </Section>
  );
}
