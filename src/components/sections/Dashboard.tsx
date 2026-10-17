import Image from "next/image";
import { dashboard } from "@/constants/content";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";

/** Dashboard web pemilik (tangkapan layar asli). */
export function Dashboard() {
  return (
    <Section id="dashboard" tone="paper" kicker={dashboard.kicker} title={dashboard.title} align="left">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.45fr]">
        <ul className="flex flex-col gap-4">
          {dashboard.points.map((p) => (
            <li key={p} className="flex gap-3 text-subtle">
              <CheckMark className="mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-xl border border-edge bg-white shadow-lift">
          <Image src={dashboard.image} alt={dashboard.alt} width={1600} height={1000} sizes="(min-width: 1024px) 680px, 92vw" className="h-auto w-full" />
        </div>
      </div>
    </Section>
  );
}
