import { Suspense } from "react";
import { Pencil, Plus } from "lucide-react";
import { ConfirmAction } from "@/components/dash/client";
import { Pill, ThemeCard } from "@/components/dash/theme-ui";
import { Card, ErrorBox, LinkButton, Loading, PageHeader } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { copyOwnerTheme, deleteOwnerTheme } from "@/lib/dash/theme-actions";
import type { Theme } from "@/lib/dash/types";

async function Content() {
  let themes: Theme[];
  try {
    themes = (await api<{ themes: Theme[] }>("owner", "/owner/themes")).data.themes;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  const mine = themes.filter((t) => t.mine && t.ready);
  const drafts = themes.filter((t) => t.mine && !t.ready);
  const sissi = themes.filter((t) => !t.mine);
  const copyBtn = (t: Theme) => (
    <ConfirmAction
      label={t.mine ? "Salin" : "Salin & ubah"}
      title={`Salin tema ${t.name}?`}
      message="Salinan menjadi tema milikmu dan editor langsung dibuka. Tema aslinya tidak berubah."
      confirm="Salin"
      tone={t.mine ? "white" : "blue"}
      action={copyOwnerTheme}
      hidden={{ id: t.id }}
    />
  );
  return (
    <>
      <PageHeader
        title="Tema booth"
        subtitle="Atur tampilan Layar tunggu booth: latar, tulisan, stiker, dan letak tombol MULAI. Pilih tema per booth di menu Booth saya."
        actions={
          <LinkButton href="/dashboard/tema/baru" tone="blue" small icon={Plus}>
            Tema baru
          </LinkButton>
        }
      />
      {drafts.length > 0 && (
        <section className="mb-8 flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Draf</h2>
          <p className="-mt-2 text-xs text-subtle">Sudah disimpan tapi belum lengkap (tombol MULAI / teks persetujuan) — belum bisa dipakai booth.</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {drafts.map((t) => (
              <ThemeCard
                key={t.id}
                theme={t}
                dim
                badges={<Pill tone="warn">Draf</Pill>}
                actions={
                  <div className="flex w-full flex-wrap justify-end gap-2">
                    <LinkButton href={`/dashboard/tema/${t.id}`} small tone="blue" icon={Pencil}>
                      Lanjutkan
                    </LinkButton>
                    <ConfirmAction label="Hapus" title={`Hapus draf ${t.name}?`} message="Draf ini dihapus permanen." confirm="Hapus" action={deleteOwnerTheme} hidden={{ id: t.id }} />
                  </div>
                }
              />
            ))}
          </div>
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Tema saya</h2>
        {mine.length === 0 ? (
          <Card>
            <p className="text-sm text-subtle">Belum ada tema buatanmu. Mulai dari tema Sissi di bawah (Salin & ubah) atau buat tema baru.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {mine.map((t) => (
              <ThemeCard
                key={t.id}
                theme={t}
                badges={
                  <>
                    {t.easy && <Pill>Mode mudah</Pill>}
                    <Pill tone="info">Milikku</Pill>
                  </>
                }
                actions={
                  <div className="flex w-full flex-wrap justify-end gap-2">
                    <LinkButton href={`/dashboard/tema/${t.id}`} small tone="blue" icon={Pencil}>
                      Atur tampilan
                    </LinkButton>
                    {copyBtn(t)}
                    <ConfirmAction
                      label="Hapus"
                      title={`Hapus tema ${t.name}?`}
                      message="Booth yang memakai tema ini kembali ke Default. Tidak bisa dibatalkan."
                      confirm="Hapus"
                      action={deleteOwnerTheme}
                      hidden={{ id: t.id }}
                    />
                  </div>
                }
              />
            ))}
          </div>
        )}
      </section>
      <section className="mt-8 flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Tema dari Sissi</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sissi.map((t) => (
            <ThemeCard key={t.id} theme={t} badges={t.builtin && <Pill>Bawaan</Pill>} actions={<div className="flex w-full justify-end">{copyBtn(t)}</div>} />
          ))}
        </div>
      </section>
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
