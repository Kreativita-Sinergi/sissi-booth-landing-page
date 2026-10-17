import { steps } from "@/constants/content";
import { ScreenShot } from "../shared/Devices";
import { NumberMark } from "../shared/Marks";
import { Section } from "../shared/Section";

export function HowItWorks() {
  return (
    <Section id="cara-kerja" kicker={steps.kicker} title={steps.title}>
      <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {steps.items.map((s, i) => (
          <li key={s.label} className="flex flex-col gap-4">
            <ScreenShot src={s.image} alt={`Langkah ${i + 1}: ${s.label}`} />
            <p className="flex items-center gap-3 font-semibold">
              <NumberMark n={i + 1} />
              {s.label}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
