import type { Metadata } from "next";
import { dashIcons } from "@/lib/dash/font";
import { Suspense } from "react";
import { Shell } from "@/components/dash/shell";
import { api, ApiError } from "@/lib/dash/api";
import { logoutOwner } from "@/lib/dash/auth-actions";
import { waLink, date } from "@/lib/dash/format";
import { requestTime } from "@/lib/dash/period";
import type { License } from "@/lib/dash/types";

export const metadata: Metadata = { title: "Dashboard · Sissi Booth", robots: { index: false }, icons: dashIcons };

async function Who() {
  let me: { name: string; email: string } | null = null;
  try {
    me = (await api<{ name: string; email: string }>("owner", "/owner/me")).data;
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
  }
  if (!me) return <p className="text-subtle">Pemilik booth</p>;
  return (
    <>
      <p className="truncate font-semibold">{me.name}</p>
      <p className="truncate text-subtle">{me.email}</p>
    </>
  );
}

/**
 * Pengingat langganan di atas semua halaman: belum pernah punya lisensi (akun baru) / lisensi belum mulai / ditangguhkan /
 * sudah habis / habis ≤ 7 hari lagi. Lisensi aktif > 7 hari → tanpa banner.
 */
async function LicenseBanner() {
  let licenses: License[];
  try {
    licenses = (await api<{ licenses: License[] }>("owner", "/owner/licenses")).data.licenses;
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    return null;
  }
  const now = await requestTime();
  const active = licenses.filter((l) => l.status === "active");
  const latest = Math.max(0, ...active.map((l) => new Date(l.ends_at).getTime()));
  const days = Math.ceil((latest - now) / 86400_000);
  if (active.length > 0 && days > 7) return null;
  const scheduled = licenses.filter((l) => l.status === "scheduled").sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0];

  type Tone = "info" | "warning" | "danger";
  let tone: Tone, text: string, cta: string, waText: string;
  if (active.length > 0) {
    tone = "warning";
    text = days <= 0 ? "Langganan Sissi Booth-mu berakhir hari ini." : `Langganan Sissi Booth-mu berakhir ${days} hari lagi.`;
    cta = "Perpanjang via WA";
    waText = "Halo tim Sissi, saya mau perpanjang langganan Sissi Booth.";
  } else if (licenses.length === 0) {
    // Akun baru: belum pernah berlangganan — bukan "habis".
    tone = "info";
    text = "Akunmu belum punya langganan. Booth bisa dicoba dulu dalam mode demo (cetakan bertanda DEMO); hubungi tim Sissi untuk mulai berlangganan.";
    cta = "Mulai berlangganan via WA";
    waText = "Halo tim Sissi, saya mau mulai berlangganan Sissi Booth.";
  } else if (scheduled) {
    tone = "info";
    text = `Langgananmu mulai ${date(scheduled.starts_at)}. Booth bisa diaktivasi setelah tanggal itu.`;
    cta = "Tanya tim Sissi";
    waText = "Halo tim Sissi, saya mau tanya soal langganan Sissi Booth.";
  } else if (licenses.some((l) => l.status === "suspended")) {
    tone = "danger";
    text = "Langganan Sissi Booth-mu sedang ditangguhkan — booth terkunci. Hubungi tim Sissi.";
    cta = "Hubungi via WA";
    waText = "Halo tim Sissi, langganan Sissi Booth saya ditangguhkan. Mohon bantuannya.";
  } else {
    tone = "danger";
    text = "Langganan Sissi Booth-mu sudah habis — booth terkunci sampai diperpanjang. Data & laporanmu tetap aman.";
    cta = "Perpanjang via WA";
    waText = "Halo tim Sissi, saya mau perpanjang langganan Sissi Booth.";
  }
  const toneCls: Record<Tone, string> = {
    info: "border-primary/20 bg-primary/5 text-primary",
    warning: "border-warning/20 bg-warning-soft text-warning",
    danger: "border-danger/20 bg-danger-soft text-danger",
  };
  const wa = waLink("085161462806", waText);
  return (
    <div className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm font-medium ${toneCls[tone]}`}>
      <span>{text}</span>
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-edge-strong bg-surface px-3 text-xs font-medium shadow-card hover:bg-canvas text-fg">
          {cta}
        </a>
      )}
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Shell
      variant="owner"
      title="Sissi Booth"
      badge="Pemilik booth"
      logout={logoutOwner}
      user={
        <Suspense fallback={<p className="text-subtle">…</p>}>
          <Who />
        </Suspense>
      }
    >
      <Suspense>
        <LicenseBanner />
      </Suspense>
      {children}
    </Shell>
  );
}
