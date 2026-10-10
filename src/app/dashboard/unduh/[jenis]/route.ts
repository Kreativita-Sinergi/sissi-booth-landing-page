import { csvQuery, proxyDownload } from "@/lib/dash/download";

const PATHS: Record<string, [string, string[]]> = {
  transaksi: ["/owner/transactions", ["from", "to", "device_id", "event_id", "status", "mode"]],
  foto: ["/owner/photos.zip", ["from", "to", "device_id"]],
};

/** Unduhan pemilik: /dashboard/unduh/transaksi (CSV), /dashboard/unduh/foto (zip foto galeri per rentang), /dashboard/unduh/tiket?batch= (CSV kode). */
export async function GET(request: Request, ctx: { params: Promise<{ jenis: string }> }) {
  const jenis = (await ctx.params).jenis;
  if (jenis === "tiket") {
    // /dashboard/unduh/tiket?batch=ID → CSV kode tiket satu batch.
    const batch = new URL(request.url).searchParams.get("batch") ?? "";
    if (!/^[0-9a-f-]{36}$/i.test(batch)) return new Response("Tidak ditemukan", { status: 404 });
    return proxyDownload("owner", `/owner/ticket-batches/${batch}/codes?format=csv`, request);
  }
  const target = PATHS[jenis];
  if (!target) return new Response("Tidak ditemukan", { status: 404 });
  // csvQuery menambah format=csv; endpoint zip mengabaikannya.
  return proxyDownload("owner", target[0] + csvQuery(request, target[1]), request);
}
