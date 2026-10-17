import { plans, site } from "@/constants/content";
import { Button } from "../shared/Button";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

export function Plans() {
  return (
    <Section id="paket" tone="paper" kicker={plans.kicker} title={plans.title} body={plans.subtitle}>
      <ul className="grid gap-6 md:grid-cols-3">
        {plans.items.map((p, i) => {
          const featured = i === 1;
          return (
            <StickerBox as="li" key={p.name} shadow={featured ? "lg" : "md"} className={cn("relative flex flex-col gap-5 p-7", featured && "ring-2 ring-brand")}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold tracking-wider text-subtle">{p.name}</h3>
                {p.badge && <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-ink">{p.badge}</span>}
              </div>
              <p className="flex-1 text-lg font-semibold">{p.body}</p>
              <Button href={site.whatsapp} external variant={featured ? "primary" : "secondary"}>
                {plans.cta}
              </Button>
            </StickerBox>
          );
        })}
      </ul>
    </Section>
  );
}
