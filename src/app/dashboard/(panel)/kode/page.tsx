import { Suspense } from "react";
import Link from "next/link";
import { BadgePercent, Download, Ticket } from "lucide-react";
import { cn } from "@/components/shared/cn";
import { ActionSwitch, ConfirmAction } from "@/components/dash/client";
import { BatchFormButton, DiscountFormButton } from "@/components/dash/sales-forms";
import { Card, Empty, ErrorBox, LinkButton, Loading, PageHeader, Table } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { date, rupiah } from "@/lib/dash/format";
import type { SP } from "@/lib/dash/period";
import { deleteDiscount, setDiscountActive, voidBatch } from "@/lib/dash/sales-actions";
import type { DiscountCode, SalesPackage, TicketBatch } from "@/lib/dash/types";

function Tabs({ tab }: { tab: string }) {
  return (
    <nav className="mb-4 inline-flex rounded-lg bg-surface p-1 shadow-card ring-1 ring-inset ring-edge" aria-label="Jenis kode">
      {(
        [
          ["tiket", "Kode tiket", Ticket],
          ["diskon", "Kode diskon", BadgePercent],
        ] as const
      ).map(([k, label, Icon]) => (
        <Link
          key={k}
          href={k === "tiket" ? "/dashboard/kode" : "/dashboard/kode?tab=diskon"}
          aria-current={tab === k ? "page" : undefined}
          className={cn("inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium", tab === k ? "bg-primary-soft text-primary" : "text-subtle hover:text-fg")}
        >
          <Icon className="size-4" strokeWidth={2} /> {label}
        </Link>
      ))}
    </nav>
  );
}

async function Tickets() {
  let batches: TicketBatch[], packages: SalesPackage[];
  try {
    const [br, pr] = await Promise.all([api<{ batches: TicketBatch[] }>("owner", "/owner/ticket-batches"), api<{ packages: SalesPackage[] }>("owner", "/owner/packages")]);
    batches = br.data.batches;
    packages = pr.data.packages;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <Card title="Batch kode tiket" action={<BatchFormButton packages={packages} />}>
      {batches.length === 0 ? (
        <Empty icon={Ticket} text="Belum ada kode tiket. Buat batch, cetak, lalu jual di kasir — tamu mengetik kodenya di booth." />
      ) : (
        <Table head={["Dibuat", "Paket", "Kode", "Terpakai", "Berlaku sampai", ""]}>
          {batches.map((b) => {
            const left = b.count - b.used - b.voided;
            return (
              <tr key={b.id}>
                <td className="whitespace-nowrap">
                  {date(b.created_at)}
                  {b.name && <span className="block text-xs text-subtle">{b.name}</span>}
                </td>
                <td>
                  {b.package.name}
                  <span className="block text-xs text-subtle">
                    {rupiah(b.package.price)} · {b.package.sheets} lembar
                  </span>
                </td>
                <td>{b.count}</td>
                <td>
                  {b.used}
                  {b.voided > 0 && <span className="block text-xs text-subtle">{b.voided} dibatalkan</span>}
                </td>
                <td className="whitespace-nowrap">{b.expires_at ? date(b.expires_at) : "Tanpa batas"}</td>
                <td>
                  <span className="flex justify-end gap-2">
                    <LinkButton href={`/dashboard/kode/${b.id}`} small>
                      Lihat & cetak
                    </LinkButton>
                    <LinkButton href={`/dashboard/unduh/tiket?batch=${b.id}`} icon={Download} small download>
                      CSV
                    </LinkButton>
                    {left > 0 && (
                      <ConfirmAction
                        label="Batalkan sisa"
                        title="Batalkan kode yang belum terpakai?"
                        message={`${left} kode yang belum terpakai tidak bisa dipakai lagi setelah booth sinkron.`}
                        confirm="Batalkan"
                        action={voidBatch}
                        hidden={{ id: b.id }}
                      />
                    )}
                  </span>
                </td>
              </tr>
            );
          })}
        </Table>
      )}
    </Card>
  );
}

async function Discounts() {
  let discounts: DiscountCode[];
  try {
    discounts = (await api<{ discounts: DiscountCode[] }>("owner", "/owner/discounts")).data.discounts;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <Card title="Kode diskon" action={<DiscountFormButton />}>
      {discounts.length === 0 ? (
        <Empty icon={BadgePercent} text="Belum ada kode diskon. Buat kode promo yang bisa diketik tamu di booth." />
      ) : (
        <Table head={["Kode", "Potongan", "Dipakai", "Berlaku", "Aktif", ""]}>
          {discounts.map((d) => (
            <tr key={d.id}>
              <td className="font-mono font-semibold">{d.code}</td>
              <td>{d.kind === "percent" ? `${d.value}%` : rupiah(d.value)}</td>
              <td>
                {d.uses}
                {d.max_uses ? ` / ${d.max_uses}` : ""}
              </td>
              <td className="whitespace-nowrap text-subtle">
                {d.starts_on || d.ends_on ? `${d.starts_on ? date(d.starts_on) : "…"} – ${d.ends_on ? date(d.ends_on) : "…"}` : "Kapan saja"}
              </td>
              <td>
                <ActionSwitch action={setDiscountActive} id={d.id} active={d.active} label={`Aktifkan ${d.code}`} />
              </td>
              <td>
                <span className="flex justify-end gap-2">
                  <DiscountFormButton discount={d} />
                  <ConfirmAction label="Hapus" title={`Hapus kode ${d.code}?`} message="Kode tidak bisa dipakai lagi setelah booth sinkron." confirm="Hapus" action={deleteDiscount} hidden={{ id: d.id }} />
                </span>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </Card>
  );
}

async function Content({ searchParams }: { searchParams: SP }) {
  const tab = (await searchParams).tab === "diskon" ? "diskon" : "tiket";
  return (
    <>
      <PageHeader title="Kode tiket & diskon" subtitle="Tiket prabayar yang dijual di kasir, dan kode promo untuk tamu." />
      <Tabs tab={tab} />
      {tab === "tiket" ? <Tickets /> : <Discounts />}
    </>
  );
}

export default function Page({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<Loading />}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}
