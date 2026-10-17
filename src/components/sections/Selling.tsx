import { selling } from "@/constants/content";
import { LaptopMockup } from "../shared/Devices";
import { Section } from "../shared/Section";

/** Cara bayar di booth (mode kiosk): paket, tunai ber-PIN, tiket & diskon, QRIS. */
export function Selling() {
  return (
    <Section id="jualan" kicker={selling.kicker} title={selling.title}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {selling.items.map((it) => {
            return (
              <li key={it.title} className="flex flex-col gap-1.5 border-l-2 border-brand pl-4">
                <h3 className="font-bold">{it.title}</h3>
                <p className="text-sm leading-relaxed text-subtle">{it.body}</p>
              </li>
            );
          })}
        </ul>
        <LaptopMockup src={selling.image} alt={selling.alt} className="mx-auto w-full max-w-[560px]" />
      </div>
    </Section>
  );
}
