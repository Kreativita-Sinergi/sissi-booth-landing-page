import { Suspense } from "react";
import { UserRound } from "lucide-react";
import { ActionSwitch, ConfirmAction } from "@/components/dash/client";
import { OperatorFormButton } from "@/components/dash/sales-forms";
import { Card, Empty, ErrorBox, Loading, PageHeader, Table } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { ago } from "@/lib/dash/format";
import { requestTime } from "@/lib/dash/period";
import { deleteOperator, setOperatorActive } from "@/lib/dash/sales-actions";
import type { Operator } from "@/lib/dash/types";

async function Content() {
  let operators: Operator[];
  try {
    operators = (await api<{ operators: Operator[] }>("owner", "/owner/operators")).data.operators;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  const now = await requestTime();
  return (
    <>
      <PageHeader title="Operator" subtitle="Kru yang menerima pembayaran tunai di booth. Setiap operator punya PIN sendiri." actions={<OperatorFormButton />} />
      <Card>
        {operators.length === 0 ? (
          <Empty icon={UserRound} text="Belum ada operator. Tambahkan kru kasir agar tamu bisa membayar tunai." />
        ) : (
          <Table head={["Nama", "Terakhir menerima tunai", "Aktif", ""]}>
            {operators.map((o) => (
              <tr key={o.id}>
                <td className="font-medium">{o.name}</td>
                <td className="text-subtle">{o.last_used_at ? ago(o.last_used_at, now) : "Belum pernah"}</td>
                <td>
                  <ActionSwitch action={setOperatorActive} id={o.id} active={o.active} label={`Aktifkan ${o.name}`} />
                </td>
                <td>
                  <span className="flex justify-end gap-2">
                    <OperatorFormButton operator={o} />
                    <ConfirmAction label="Hapus" title={`Hapus operator ${o.name}?`} message="PIN-nya tidak bisa dipakai lagi setelah booth sinkron. Rekap tunai lama tetap tersimpan." confirm="Hapus" action={deleteOperator} hidden={{ id: o.id }} />
                  </span>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <p className="mt-3 text-xs text-subtle">
        Di booth: tamu memilih “Bayar tunai” → operator memasukkan PIN → pilih paket & jumlah cetak. Transaksi tercatat atas nama operator di Rekap tunai.
      </p>
    </>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <Content />
    </Suspense>
  );
}
