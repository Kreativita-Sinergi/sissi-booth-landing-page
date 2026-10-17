import type { Metadata } from "next";
import { dashIcons } from "@/lib/dash/font";
import { Suspense } from "react";
import { LoginForm } from "@/components/dash/login";
import { site } from "@/constants/content";
import { loginOwner } from "@/lib/dash/auth-actions";

const forgot = `${site.whatsapp}?text=${encodeURIComponent("Halo Sissi, saya lupa kata sandi dashboard Sissi Booth. Email akun saya: ")}`;

export const metadata: Metadata = { title: "Masuk · Dashboard Sissi Booth", robots: { index: false }, icons: dashIcons };

async function Form({ searchParams }: { searchParams: Promise<{ habis?: string; next?: string }> }) {
  const sp = await searchParams;
  return (
    <LoginForm
      action={loginOwner}
      title="Dashboard pemilik booth"
      subtitle="Pantau pendapatan, transaksi, dan galeri booth-mu. Akun dibuat oleh tim Sissi."
      expired={sp.habis === "1"}
      next={sp.next}
      help={
        <>
          Lupa kata sandi?{" "}
          <a href={forgot} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
            Chat tim Sissi
          </a>
          , kami reset dan kirim sandi baru. Setelah masuk, ganti di menu Pengaturan.
        </>
      }
    />
  );
}

export default function Page(props: { searchParams: Promise<{ habis?: string; next?: string }> }) {
  return (
    <Suspense>
      <Form searchParams={props.searchParams} />
    </Suspense>
  );
}
