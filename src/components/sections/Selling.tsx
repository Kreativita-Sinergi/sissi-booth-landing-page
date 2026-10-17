import { Banknote, Package, QrCode, Ticket } from "lucide-react";
import { selling } from "@/constants/content";
import { LaptopMockup } from "../shared/Devices";
import { Section } from "../shared/Section";

const icons = [Package, Banknote, Ticket, QrCode];

/** Cara bayar di booth (mode kiosk): paket, tunai ber-PIN, tiket & diskon, QRIS. */
export function Selling() {
  return (
    <Section id="jualan" kicker={selling.kicker} title={selling.title}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {selling.items.map((it, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={it.title} className="flex flex-col gap-2">
                <span className="mb-1 flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon aria-hidden className="size-5" strokeWidth={2} />
                </span>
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
