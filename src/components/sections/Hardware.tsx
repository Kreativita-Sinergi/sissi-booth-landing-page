import { Camera, Laptop, Printer } from "lucide-react";
import { devices } from "@/constants/content";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

const icons = [Camera, Printer, Laptop];

/** Rekomendasi perangkat (kamera, printer, laptop) dengan status dukungan jujur: Teruji / Didukung. */
export function Hardware() {
  return (
    <Section id="perangkat" kicker={devices.kicker} title={devices.title} body={devices.body}>
      <div className="grid gap-6 lg:grid-cols-3">
        {devices.groups.map((g, gi) => {
          const Icon = icons[gi % icons.length];
          return (
            <StickerBox key={g.title} className="flex flex-col gap-5 p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon aria-hidden className="size-5" strokeWidth={2} />
                </span>
                <h3 className="text-lg font-bold">{g.title}</h3>
              </div>
              <ul className="flex flex-col divide-y divide-edge">
                {g.items.map((it) => (
                  <li key={it.name} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold leading-snug">{it.name}</p>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                          it.status === "tested" ? "bg-[#ecfdf3] text-[#067647]" : "bg-canvas text-subtle",
                        )}
                      >
                        {devices.status[it.status]}
                      </span>
                    </div>
                    <p className="text-sm text-subtle">{it.how}</p>
                    <p className="text-xs text-subtle/80">{it.note}</p>
                  </li>
                ))}
              </ul>
            </StickerBox>
          );
        })}
      </div>
      <p className="mt-8 text-center text-sm text-subtle">{devices.note}</p>
    </Section>
  );
}
