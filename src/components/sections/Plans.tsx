import { Check, Minus } from "lucide-react";
import { type PlanCell, plans, site } from "@/constants/content";
import { Button } from "../shared/Button";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";

function Cell({ v }: { v: PlanCell }) {
  if (v === true) return <Check aria-label="Ada" className="mx-auto size-5 text-brand" strokeWidth={2.5} />;
  if (v === false) return <Minus aria-label="Tidak" className="mx-auto size-4 text-edge-strong" strokeWidth={2} />;
  return <span className={cn("text-sm", v === "Segera" ? "font-medium text-subtle" : "font-semibold")}>{v}</span>;
}

/** Jenis paket (Basic/Pro/Bisnis) + tabel perbandingan fitur ala ourbooth/fotoo. Harga: "Tanya harga" (belum ditentukan). */
export function Plans() {
  const featured = 1;
  return (
    <Section id="paket" tone="paper" kicker={plans.kicker} title={plans.title} body={plans.subtitle}>
      <div className="overflow-x-auto rounded-2xl border border-edge bg-white shadow-soft">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="align-top">
              <th scope="col" className="w-[34%] p-6" />
              {plans.tiers.map((t, i) => (
                <th key={t.key} scope="col" className={cn("w-[22%] p-6 font-normal", i === featured && "bg-brand-soft/60")}>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{t.name}</span>
                    {t.badge && <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">{t.badge}</span>}
                  </div>
                  <p className="mt-1 min-h-[60px] text-sm text-subtle">{t.body}</p>
                  <Button href={site.whatsapp} external variant={i === featured ? "primary" : "secondary"} className="mt-4 w-full">
                    {plans.cta}
                  </Button>
                </th>
              ))}
            </tr>
          </thead>
          {plans.groups.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th colSpan={4} scope="colgroup" className="bg-canvas px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-subtle">
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="border-t border-edge">
                  <th scope="row" className="px-6 py-3 text-sm font-medium">
                    {r.label}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cn("px-6 py-3 text-center", i === featured && "bg-brand-soft/60")}>
                      <Cell v={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-6 text-sm text-subtle">{plans.daily}</p>
    </Section>
  );
}
