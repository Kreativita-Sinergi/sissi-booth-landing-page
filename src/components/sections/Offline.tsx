import { offline } from "@/constants/content";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

export function Offline() {
  return (
    <Section tone="ink" kicker={offline.kicker} title={offline.title}>
      <ul className="grid gap-6 md:grid-cols-3">
        {offline.items.map((o) => {
          return (
            <li key={o.title} className={cn("flex flex-col gap-3 rounded-2xl p-6", o.highlight ? "bg-brand text-white" : "bg-white/5 ring-1 ring-white/10")}>
              <h3 className="text-lg font-bold">{o.title}</h3>
              <p className={o.highlight ? "text-white/90" : "text-white/70"}>{o.body}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
