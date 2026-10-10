import { Suspense } from "react";
import { Package } from "lucide-react";
import { ActionSwitch, ConfirmAction } from "@/components/dash/client";
import { PackageFormButton, PaymentToggles, PrintSettingsForm } from "@/components/dash/sales-forms";
import { Card, Empty, ErrorBox, Loading, PageHeader, Table } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { rupiah } from "@/lib/dash/format";
import { deletePackage, setPackageActive } from "@/lib/dash/sales-actions";
import type { Booth, BoothPayment, PrintSettings, SalesPackage } from "@/lib/dash/types";

async function Content() {
  let packages: SalesPackage[], settings: PrintSettings, payments: BoothPayment[], booths: Booth[];
  try {
    const [pr, sr, br, dr] = await Promise.all([
      api<{ packages: SalesPackage[] }>("owner", "/owner/packages"),
      api<PrintSettings>("owner", "/owner/print-settings"),
      api<{ booths: BoothPayment[] }>("owner", "/owner/booth-payments"),
      api<{ booths: Booth[] }>("owner", "/owner/booths?per_page=100"),
    ]);
    packages = pr.data.packages;
    settings = sr.data;
    payments = br.data.booths;
    booths = dr.data.booths;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <>
      <PageHeader title="Paket & harga" subtitle="Paket yang dipilih tamu di booth, harga lembar tambahan, dan cara bayar per booth." actions={<PackageFormButton />} />
      <div className="flex flex-col gap-6">
        <Card title="Paket">
          {packages.length === 0 ? (
            <Empty icon={Package} text="Belum ada paket. Tambahkan paket pertama, mis. “Strip 2 lembar · Rp30.000”." />
          ) : (
            <Table head={["Paket", "Harga", "Lembar", "Tampil", ""]}>
              {packages.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium">{p.name}</td>
                  <td className="whitespace-nowrap">{rupiah(p.price)}</td>
                  <td>{p.sheets} lembar</td>
                  <td>
                    <ActionSwitch action={setPackageActive} id={p.id} active={p.active} label={`Tampilkan ${p.name}`} />
                  </td>
                  <td>
                    <span className="flex justify-end gap-2">
                      <PackageFormButton pkg={p} />
                      <ConfirmAction label="Hapus" title={`Hapus paket ${p.name}?`} message="Paket hilang dari booth setelah sinkron. Kode tiket yang sudah dibuat tetap berlaku." confirm="Hapus" action={deletePackage} hidden={{ id: p.id }} />
                    </span>
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
        <Card title="Lembar tambahan">
          <PrintSettingsForm settings={settings} />
        </Card>
        <Card title="Cara bayar per booth">
          {payments.length === 0 ? (
            <Empty text="Belum ada booth aktif." />
          ) : (
            <Table head={["Booth", "Cara bayar yang aktif"]}>
              {payments.map((p) => (
                <tr key={p.booth_id}>
                  <td className="font-medium">{booths.find((b) => b.id === p.booth_id)?.name ?? "Booth"}</td>
                  <td>
                    <PaymentToggles booth={p} />
                  </td>
                </tr>
              ))}
            </Table>
          )}
          <p className="mt-3 text-xs text-subtle">Tunai dibuka operator dengan PIN. QRIS masih mode simulasi. Kode tiket dijual di kasir dan diketik tamu di booth.</p>
        </Card>
      </div>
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
