import Image from "next/image";
import { editors } from "@/constants/content";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";

/** Editor tema & template di dashboard web (tangkapan layar asli). */
export function Editors() {
  return (
    <Section tone="paper" kicker={editors.kicker} title={editors.title}>
      <div className="flex flex-col gap-16">
        {editors.items.map((e, i) => (
          <article key={e.title} className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <div className={i % 2 ? "lg:order-2" : undefined}>
              <div className="overflow-hidden rounded-xl border border-edge bg-white shadow-lift">
                <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-edge bg-canvas px-3">
                  {["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"].map((c) => (
                    <span key={c} className={`size-2.5 rounded-full ${c}`} />
                  ))}
                </div>
                <Image src={e.image} alt={e.alt} width={1600} height={1000} sizes="(min-width: 1024px) 660px, 92vw" className="h-auto w-full" />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="text-2xl font-bold md:text-3xl">{e.title}</h3>
              <ul className="flex flex-col gap-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-subtle">
                    <CheckMark className="mt-0.5" />
                    <span>{p}</span>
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
