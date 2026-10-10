import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { ConfirmAction } from "@/components/dash/client";
import { PrintButton } from "@/components/dash/print-button";
import { Badge, Card, ErrorBox, LinkButton, Loading, PageHeader, Table } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { date, dateTime, rupiah } from "@/lib/dash/format";
import { voidCode } from "@/lib/dash/sales-actions";
import type { TicketBatch, TicketCode } from "@/lib/dash/types";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let batch: TicketBatch, codes: TicketCode[];
  try {
    const r = await api<{ batch: TicketBatch; codes: TicketCode[] }>("owner", `/owner/ticket-batches/${id}/codes`);
    batch = r.data.batch;
    codes = r.data.codes;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  const available = codes.filter((c) => c.status === "available");
  return (
    <>
      <div className="print:hidden">
        <PageHeader
          title={`Kode tiket · ${batch.package.name}`}
          subtitle={`${batch.count} kode · ${rupiah(batch.package.price)} · ${batch.package.sheets} lembar · ${batch.expires_at ? `berlaku sampai ${date(batch.expires_at)}` : "tanpa batas waktu"}`}
          actions={
            <>
              <LinkButton href="/dashboard/kode" icon={ArrowLeft} small>
                Kembali
              </LinkButton>
              <LinkButton href={`/dashboard/unduh/tiket?batch=${batch.id}`} icon={Download} small download>
                CSV
              </LinkButton>
              <PrintButton label={`Cetak ${available.length} kode tersedia`} />
            </>
          }
        />
      </div>
      {/* Lembar cetak: kartu kode yang masih tersedia, siap digunting. */}
      <div className="hidden grid-cols-3 gap-2 print:grid">
        {available.map((c) => (
          <div key={c.id} className="break-inside-avoid rounded-lg border border-dashed border-fg/40 p-3 text-center">
            <p className="text-[10px] uppercase tracking-wide">Tiket foto · {batch.package.name}</p>
            <p className="my-1 font-mono text-xl font-bold tracking-wider">{c.code}</p>
            <p className="text-[10px]">Ketik kode ini di booth{batch.expires_at ? ` · s/d ${date(batch.expires_at)}` : ""}</p>
          </div>
        ))}
      </div>
      <div className="print:hidden">
        <Card>
          <Table head={["Kode", "Status", "Dipakai", "Booth", ""]}>
            {codes.map((c) => (
              <tr key={c.id}>
                <td className="font-mono font-semibold">{c.code}</td>
                <td>
                  <Badge status={c.status} />
                </td>
                <td className="whitespace-nowrap text-subtle">{c.used_at ? dateTime(c.used_at) : "—"}</td>
                <td className="text-subtle">{c.booth_name ?? "—"}</td>
                <td className="text-right">
                  {c.status === "available" && (
                    <ConfirmAction label="Batalkan" title={`Batalkan kode ${c.code}?`} message="Kode tidak bisa dipakai lagi setelah booth sinkron." confirm="Batalkan" action={voidCode} hidden={{ id: c.id, batch_id: batch.id }} />
                  )}
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}
