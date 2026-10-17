import Image from "next/image";
import { editors } from "@/constants/content";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";

/** Editor tema & template di dashboard web (tangkapan layar asli). */
export function Editors() {
  return (
    <Section tone="white" kicker={editors.kicker} kickerAccent="green" title={editors.title}>
      <div className="flex flex-col gap-16">
        {editors.items.map((e, i) => (
          <article key={e.title} className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div className={i % 2 ? "lg:order-2" : undefined}>
              <div className="overflow-hidden rounded-2xl border-4 border-ink bg-white shadow-hard-lg">
                <div aria-hidden className="flex h-7 items-center gap-1.5 border-b-[3px] border-ink bg-paper px-3">
                  {["bg-booth-pink", "bg-booth-yellow", "bg-booth-green"].map((c) => (
                    <span key={c} className={`size-2.5 rounded-full border-2 border-ink ${c}`} />
                  ))}
                </div>
                <Image src={e.image} alt={e.alt} width={1600} height={1000} sizes="(min-width: 1024px) 660px, 92vw" className="h-auto w-full" />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="font-display text-3xl leading-none md:text-4xl">{e.title}</h3>
              <ul className="flex flex-col gap-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-lg font-bold">
                    <CheckMark className="mt-0.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
