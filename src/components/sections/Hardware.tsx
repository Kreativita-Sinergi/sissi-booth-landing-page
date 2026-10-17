import { type DeviceIcon, devices } from "@/constants/content";
import { showcaseTemplates } from "@/constants/showcase";
import { DeviceArt } from "../shared/DeviceArt";
import { Section } from "../shared/Section";

const tints: Record<DeviceIcon, string> = {
  printer: "from-brand-soft/70",
  selphy: "from-brand-soft/70",
  camera: "from-[#eef4ff]",
  hdmi: "from-[#eef4ff]",
  webcam: "from-[#eef4ff]",
  laptop: "from-canvas",
};
const printSrc = (name?: string) => {
  const t = showcaseTemplates.find((x) => x.name === name);
  return t ? `/showcase/template/${t.id}.webp` : undefined;
};

/** Perangkat yang bisa disambungkan (pola ourbooth): baris merek + kartu per jenis perangkat. */
export function Hardware() {
  return (
    <Section id="perangkat" kicker={devices.kicker} title={devices.title} body={devices.body}>
      <div className="mb-12 flex flex-col gap-3">
        {(["printer", "camera"] as const).map((k) => (
          <div key={k} className="flex flex-wrap items-center gap-x-6 gap-y-2">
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
          return (
            <li key={d.title} className="flex flex-col overflow-hidden rounded-2xl border border-edge bg-white shadow-soft">
              <div className={`flex h-44 items-center justify-center bg-gradient-to-b to-white px-4 pt-3 ${tints[d.icon]}`}>
                <DeviceArt kind={d.icon} print={printSrc("print" in d ? d.print : undefined)} screen={"screen" in d ? `/showcase/tema/${d.screen}.webp` : undefined} />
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
      <p className="mt-8 max-w-2xl text-sm text-subtle">{devices.note}</p>
    </Section>
  );
}
