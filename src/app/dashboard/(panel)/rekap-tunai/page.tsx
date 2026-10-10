import { Suspense } from "react";
import { Banknote } from "lucide-react";
import { FilterSelect, PeriodPicker } from "@/components/dash/client";
import { BarChart, Card, Empty, ErrorBox, Loading, PageHeader, Stat, Table } from "@/components/dash/ui";
import { api, ApiError, qs } from "@/lib/dash/api";
import { dayLabel, METHOD_LABEL, number, rupiah } from "@/lib/dash/format";
import { periodFrom, type SP } from "@/lib/dash/period";
import type { Booth, CashSummary } from "@/lib/dash/types";

async function Content({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const per = await periodFrom(sp);
  let sum: CashSummary, booths: Booth[];
  try {
    const [sr, br] = await Promise.all([
      api<CashSummary>("owner", `/owner/cash-summary${qs({ ...per, device_id: sp.device_id })}`),
      api<{ booths: Booth[] }>("owner", "/owner/booths?per_page=100"),
    ]);
    sum = sr.data;
    booths = br.data.booths;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  const total = sum.by_method.reduce((a, m) => a + m.amount, 0);
  return (
    <>
      <PageHeader title="Rekap tunai" subtitle="Uang tunai yang diterima operator di booth, per hari dan per operator." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <PeriodPicker from={per.from} to={per.to} />
        {booths.length > 1 && (
          <FilterSelect name="device_id" value={sp.device_id ?? ""} label="Booth" options={[{ value: "", label: "Semua booth" }, ...booths.map((b) => ({ value: b.id, label: b.name }))]} />
        )}
      </div>
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Tunai diterima" value={rupiah(sum.cash_total)} tone="green" />
        <Stat label="Transaksi tunai" value={number(sum.cash_count)} />
        <Stat label="Semua pembayaran" value={rupiah(total)} hint="Tunai + QRIS + kode tiket" />
        <Stat label="Operator aktif" value={number(sum.by_operator.filter((o) => o.operator_id).length)} />
      </div>
      {sum.cash_count === 0 ? (
        <Card>
          <Empty icon={Banknote} text="Belum ada pembayaran tunai pada periode ini." />
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Card title="Tunai per hari">
            <BarChart points={sum.by_day.map((d) => ({ date: d.date, revenue: d.amount, transactions: d.count }))} tone="green" />
          </Card>
          <Card title="Per operator">
            <Table head={["Operator", "Transaksi", "Tunai"]}>
              {sum.by_operator.map((o) => (
                <tr key={o.operator_id ?? "tanpa"}>
                  <td className="font-medium">{o.name}</td>
                  <td>{number(o.count)}</td>
                  <td className="whitespace-nowrap font-semibold">{rupiah(o.amount)}</td>
                </tr>
              ))}
            </Table>
          </Card>
        </div>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Rincian harian (tunai)">
          <Table head={["Tanggal", "Transaksi", "Tunai"]} empty={sum.by_day.length === 0}>
            {[...sum.by_day].reverse().map((d) => (
              <tr key={d.date}>
                <td className="whitespace-nowrap">{dayLabel(d.date)}</td>
                <td>{number(d.count)}</td>
                <td className="whitespace-nowrap font-semibold">{rupiah(d.amount)}</td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card title="Per cara bayar">
          <Table head={["Cara bayar", "Transaksi", "Nominal"]} empty={sum.by_method.length === 0}>
            {sum.by_method.map((m) => (
              <tr key={m.method}>
                <td>{METHOD_LABEL[m.method] ?? m.method}</td>
                <td>{number(m.count)}</td>
                <td className="whitespace-nowrap font-semibold">{rupiah(m.amount)}</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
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
