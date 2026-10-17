import { Camera, Laptop, Printer, Video, Webcam, type LucideIcon } from "lucide-react";
import { type DeviceIcon, devices } from "@/constants/content";
import { Section } from "../shared/Section";

const icons: Record<DeviceIcon, LucideIcon> = { printer: Printer, selphy: Printer, camera: Camera, hdmi: Video, webcam: Webcam, laptop: Laptop };
const tints: Record<DeviceIcon, string> = {
  printer: "from-brand-soft to-white text-brand",
  selphy: "from-brand-soft to-white text-brand",
  camera: "from-[#eef4ff] to-white text-booth-blue",
  hdmi: "from-[#eef4ff] to-white text-booth-blue",
  webcam: "from-[#eef4ff] to-white text-booth-blue",
  laptop: "from-canvas to-white text-charcoal",
};

/** Perangkat yang bisa disambungkan (pola ourbooth): baris merek + kartu per jenis perangkat. */
export function Hardware() {
  return (
    <Section id="perangkat" kicker={devices.kicker} title={devices.title} body={devices.body}>
      <div className="mb-12 flex flex-col gap-4 md:items-center">
        {(["printer", "camera"] as const).map((k) => (
          <div key={k} className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-center">
            <span className="w-16 text-xs font-semibold uppercase tracking-wider text-subtle">{devices.brandsLabel[k]}</span>
            {devices.brands[k].map((b) => (
              <span key={b} className="text-lg font-bold tracking-tight text-charcoal/70">
                {b}
              </span>
            ))}
          </div>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {devices.items.map((d) => {
          const Icon = icons[d.icon];
          return (
            <li key={d.title} className="flex flex-col overflow-hidden rounded-2xl border border-edge bg-white shadow-soft">
              <div className={`flex h-36 items-center justify-center bg-gradient-to-b ${tints[d.icon]}`}>
                <Icon aria-hidden className="size-14" strokeWidth={1.4} />
              </div>
              <div className="flex flex-1 flex-col gap-1 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{d.category}</p>
                <h3 className="text-lg font-bold">{d.title}</h3>
                <p className="text-sm text-subtle">{d.models}</p>
                <dl className="mt-4 flex flex-col gap-2 border-t border-edge pt-4 text-sm">
                  {(["connect", "result"] as const).map((k) => (
                    <div key={k} className="grid grid-cols-[64px_1fr] gap-2">
                      <dt className="text-subtle">{devices.rowLabels[k]}</dt>
                      <dd className="font-medium">{d[k]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-subtle">{devices.note}</p>
    </Section>
  );
}
