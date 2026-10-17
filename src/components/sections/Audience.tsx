import { audience } from "@/constants/content";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

/** Kartu skenario per segmen: cara pakai + mode & paket yang pas. */
export function Audience() {
  return (
    <Section kicker={audience.kicker} title={audience.title}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {audience.items.map((a) => (
          <StickerBox as="li" key={a.label} className="flex flex-col gap-3 p-6">
            <h3 className="text-lg font-bold">{a.label}</h3>
            <p className="leading-relaxed text-subtle">{a.use}</p>
            <dl className="mt-auto flex flex-wrap gap-2 pt-2 text-xs">
              {[
                [audience.modeLabel, a.mode],
                [audience.planLabel, a.plan],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-1 rounded-full bg-canvas px-3 py-1">
                  <dt className="text-subtle">{k}:</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </StickerBox>
        ))}
      </ul>
    </Section>
  );
}
