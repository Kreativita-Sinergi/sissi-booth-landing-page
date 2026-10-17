"use client";

import { Check, Minus } from "lucide-react";
import { useState } from "react";
import { type PlanCell, plans, site } from "@/constants/content";
import { Button } from "../shared/Button";
import { cn } from "../shared/cn";

type Duration = keyof typeof plans.prices;

/** 149000 → "Rp149rb", 1490000 → "Rp1,49jt". */
function rp(n: number) {
  if (n >= 1_000_000) return `Rp${(n / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 2 })}jt`;
  return `Rp${Math.round(n / 1000)}rb`;
}

function Cell({ v }: { v: PlanCell }) {
  if (v === true) return <Check aria-label="Ada" className="mx-auto size-5 text-brand" strokeWidth={2.5} />;
  if (v === false) return <Minus aria-label="Tidak" className="mx-auto size-4 text-edge-strong" strokeWidth={2} />;
  return <span className={cn("text-sm", v === "Segera" ? "font-medium text-subtle" : "font-semibold")}>{v}</span>;
}

/** Tabel paket dengan pilihan durasi: harian/mingguan → satu kolom Paket Acara; bulanan/tahunan → Basic/Pro/Bisnis. */
export function PlanTable() {
  const [duration, setDuration] = useState<Duration>("monthly");
  const short = duration === "daily" || duration === "weekly";
  const featured = short ? 0 : 1;
  const prices: number[] = plans.prices[duration];
  const columns = short
    ? [{ key: "event", name: plans.event.name, body: plans.event.body[duration], badge: null as string | null }]
    : plans.tiers;
  const cells = (r: { cells: readonly PlanCell[]; event?: readonly PlanCell[] }): PlanCell[] =>
    short ? [r.event ? r.event[duration === "daily" ? 0 : 1] : r.cells[1]] : [...r.cells];

  return (
    <>
      <p className="mb-3 inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-ink">{plans.badge}</p>
      <br />
      <div role="tablist" aria-label="Durasi paket" className="mb-6 grid w-full grid-cols-4 gap-1 rounded-full border border-edge bg-white p-1 shadow-soft sm:inline-grid sm:w-auto">
        {plans.durations.map((d) => (
          <button
            key={d.key}
            type="button"
            role="tab"
            aria-selected={duration === d.key}
            onClick={() => setDuration(d.key as Duration)}
            className={cn(
              "rounded-full px-2 py-2 text-sm font-semibold transition-colors sm:px-4",
              duration === d.key ? "bg-charcoal text-white" : "text-subtle hover:text-ink",
            )}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className={cn("overflow-x-auto rounded-2xl border border-edge bg-white shadow-soft", short && "max-w-3xl")}>
        <table className={cn("w-full border-collapse text-left", !short && "min-w-[720px]")}>
          <thead>
            <tr className="align-top">
              <th scope="col" className={cn("p-4 sm:p-6", short ? "w-1/2" : "w-[34%]")} />
              {columns.map((t, i) => (
                <th key={t.key} scope="col" className={cn("p-4 font-normal sm:p-6", short ? "w-1/2" : "w-[22%]", i === featured && "bg-brand-soft/60")}>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{t.name}</span>
                    {t.badge && <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">{t.badge}</span>}
                  </div>
                  <p className="mt-1 min-h-[60px] text-sm text-subtle">{t.body}</p>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="text-2xl font-bold tracking-tight sm:text-3xl">{rp(prices[i])}</span>
                    <span className="text-sm text-subtle">{plans.per[duration]}</span>
                  </p>
                  <p className="mt-1 min-h-5 text-xs text-subtle">
                    {duration === "yearly" && plans.yearlyHint.replace("{month}", rp(Math.round(prices[i] / 12 / 1000) * 1000))}
                  </p>
                  <Button
                    href={`${site.whatsapp}?text=${encodeURIComponent(plans.waText.replace("{plan}", `${t.name} ${plans.durations.find((d) => d.key === duration)?.label}`))}`}
                    external variant={i === featured ? "primary" : "secondary"} className="mt-4 w-full">
                    {plans.cta}
                  </Button>
                </th>
              ))}
            </tr>
          </thead>
          {plans.groups.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th colSpan={columns.length + 1} scope="colgroup" className="bg-canvas px-4 py-2.5 sm:px-6 text-xs font-semibold uppercase tracking-wider text-subtle">
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label} className="border-t border-edge">
                  <th scope="row" className="px-4 py-3 text-sm font-medium sm:px-6">
                    {r.label}
                  </th>
                  {cells(r).map((c, i) => (
                    <td key={i} className={cn("px-4 py-3 text-center sm:px-6", i === featured && "bg-brand-soft/60")}>
                      <Cell v={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-6 text-sm text-subtle">{short ? plans.note.short : plans.note.long}</p>
    </>
  );
}
