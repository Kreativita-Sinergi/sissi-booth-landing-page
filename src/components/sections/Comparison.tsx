import { Check } from "lucide-react";
import { comparison, type CompareCell } from "@/constants/content";
import { cn } from "../shared/cn";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

/** Isi sel: centang kecil bila memang bisa, titik abu-abu bila tidak — tanpa "✗" yang menyerang. */
function Cell({ cell }: { cell: CompareCell }) {
  return (
    <span className="flex items-start gap-2.5">
      {cell.ok ? (
        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
          <Check aria-hidden className="size-3" strokeWidth={3.5} />
        </span>
      ) : (
        <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-edge-strong" />
      )}
      <span className={cn("leading-snug", cell.ok ? "font-medium text-fg" : "text-subtle")}>{cell.text}</span>
    </span>
  );
}

export function Comparison() {
  const { columns, rows } = comparison;
  return (
    <Section kicker={comparison.kicker} title={comparison.title}>
      {/* Desktop: tabel tiga kolom. */}
      <StickerBox className="hidden overflow-hidden md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-edge text-sm">
              <td className="w-[28%] p-5" />
              <th scope="col" className="p-5 font-semibold text-subtle">{columns.manual}</th>
              <th scope="col" className="bg-brand-soft p-5 font-semibold text-brand-ink">{columns.ours}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-edge last:border-0">
                <th scope="row" className="p-5 font-semibold">{r.label}</th>
                <td className="p-5"><Cell cell={r.manual} /></td>
                <td className="bg-brand-soft/60 p-5"><Cell cell={r.ours} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </StickerBox>

      {/* Mobile: satu kartu per baris, dua kotak berdampingan. */}
      <ul className="flex flex-col gap-4 md:hidden">
        {rows.map((r) => (
          <StickerBox as="li" key={r.label} className="p-4">
            <p className="mb-3 font-semibold">{r.label}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-edge p-3">
                <p className="mb-2 text-xs font-semibold text-subtle">{columns.manual}</p>
                <Cell cell={r.manual} />
              </div>
              <div className="rounded-lg bg-brand-soft p-3">
                <p className="mb-2 text-xs font-semibold text-brand-ink">{columns.ours}</p>
                <Cell cell={r.ours} />
              </div>
            </div>
          </StickerBox>
        ))}
      </ul>
      <p className="mt-4 text-sm text-subtle">{comparison.note}</p>
    </Section>
  );
}
