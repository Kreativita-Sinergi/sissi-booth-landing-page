import { selling } from "@/constants/content";
import { LaptopMockup } from "../shared/Devices";
import { NumberMark } from "../shared/Marks";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

/** Cara bayar di booth (mode kiosk): paket, tunai ber-PIN, tiket & diskon, QRIS. */
export function Selling() {
  return (
    <Section id="jualan" tone="white" kicker={selling.kicker} kickerAccent="green" title={selling.title}>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <ul className="grid gap-5 sm:grid-cols-2">
          {selling.items.map((it, i) => (
            <StickerBox as="li" key={it.title} shadow="sm" className="relative flex flex-col gap-2 p-5 pt-7">
              <NumberMark n={i + 1} className="absolute -left-3 -top-4" />
              <h3 className="font-label text-lg">{it.title}</h3>
              <p className="text-sm font-bold leading-relaxed text-muted">{it.body}</p>
            </StickerBox>
          ))}
        </ul>
        <LaptopMockup src={selling.image} alt={selling.alt} className="mx-auto w-full max-w-[560px]" />
      </div>
    </Section>
  );
}
