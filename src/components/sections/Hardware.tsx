import Image from "next/image";
import { type DeviceIcon, devices } from "@/constants/content";
import { Section } from "../shared/Section";

/** Warna panel foto per perangkat: [latar, lengkungan]. */
const panels: Record<DeviceIcon, [string, string]> = {
  printer: ["#fff1e8", "#ffd9c2"],
  selphy: ["#eaf2ff", "#c9dcff"],
  camera: ["#fdecef", "#f9cdd6"],
  hdmi: ["#eefaf3", "#c8efd8"],
  webcam: ["#f3efff", "#ddd2ff"],
  laptop: ["#fff8e6", "#ffe7a8"],
};

/**
 * Perangkat yang bisa disambungkan (pola ourbooth): baris merek + kartu mendatar — foto produk asli tanpa latar di
 * panel warna berlengkung (kiri), keterangan (kanan). Foto: Wikimedia Commons, lihat public/showcase/devices/CREDITS.txt.
 */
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
      <ul className="grid gap-6 lg:grid-cols-2">
        {devices.items.map((d) => {
          const [bg, arc] = panels[d.icon];
          return (
            <li key={d.title} className="group grid overflow-hidden rounded-3xl border border-edge bg-white shadow-soft sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex min-h-56 items-center justify-center overflow-hidden" style={{ background: bg }}>
                <span aria-hidden className="absolute -bottom-24 -left-20 size-72 rounded-full border-[28px]" style={{ borderColor: arc }} />
                <Image
                  src={`/showcase/devices/${d.icon}.webp`}
                  alt={d.title}
                  width={640}
                  height={480}
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, 80vw"
                  className="relative h-auto max-h-48 w-[82%] object-contain drop-shadow-[0_18px_22px_rgba(16,24,40,0.22)] transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>
              <div className="flex flex-col gap-1 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-subtle">{d.category}</p>
                <h3 className="text-xl font-bold">{d.title}</h3>
                <p className="text-sm text-subtle">{d.models}</p>
                <dl className="mt-4 flex flex-col gap-3 border-t border-edge pt-4 text-sm">
                  {(["connect", "result"] as const).map((k) => (
                    <div key={k} className="flex flex-col gap-1">
                      <dt className="self-start rounded-md bg-canvas px-2 py-0.5 text-xs font-semibold">{devices.rowLabels[k]}</dt>
                      <dd className="text-fg">{d[k]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 max-w-3xl text-sm text-subtle">
        {devices.note}{" "}
        <a href={devices.credits.href} className="underline underline-offset-2 hover:text-fg">
          {devices.credits.label}
        </a>
        .
      </p>
    </Section>
  );
}
