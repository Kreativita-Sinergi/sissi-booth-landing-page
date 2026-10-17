import { Suspense } from "react";
import { Pencil, Plus } from "lucide-react";
import { ActionSwitch, ConfirmAction } from "@/components/dash/client";
import { Pill, ThemeCard } from "@/components/dash/theme-ui";
import { ErrorBox, LinkButton, Loading, PageHeader } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { copyAdminTheme, deleteTheme, setThemeActive } from "@/lib/dash/theme-actions";
import type { Theme } from "@/lib/dash/types";

async function Content() {
  let themes: Theme[];
  try {
    themes = (await api<{ themes: Theme[] }>("admin", "/admin/themes")).data.themes;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <>
      <PageHeader
        title="Tema booth"
        subtitle="Tema = gaya semua layar booth + susunan Layar tunggu (latar, tulisan, letak tombol). Pemilik memilih tema per booth; paket harian selalu Default (mingguan ke atas bebas memilih)."
        actions={
          <LinkButton href="/admin/tema/baru" tone="blue" small icon={Plus}>
            Tema baru
          </LinkButton>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {themes.map((t) => (
          <ThemeCard
            key={t.id}
            theme={t}
            dim={!t.active}
            badges={
              <>
                {t.builtin && <Pill tone="info">Bawaan aplikasi</Pill>}
                {t.easy && <Pill>Mode mudah</Pill>}
                {!t.ready && <Pill tone="warn">Draf</Pill>}
                {!t.active && <Pill>Nonaktif</Pill>}
              </>
            }
            meta={
              <>
                <span className="font-mono">{t.slug}</span> · {t.booths ?? 0} booth · frame: {t.categories.map((c) => c.name).join(", ") || "—"}
              </>
            }
            actions={
              <>
                <ActionSwitch action={setThemeActive} id={t.id} active={t.active} label={`Aktifkan ${t.name}`} />
                <div className="flex flex-wrap gap-2">
                  <LinkButton href={`/admin/tema/${t.id}`} small tone="blue" icon={Pencil}>
                    Atur tampilan
                  </LinkButton>
                  <ConfirmAction
                    label="Salin"
                    title={`Salin tema ${t.name}?`}
                    message="Salinan dibuat (nonaktif) lalu editor dibuka. Aktifkan setelah selesai diatur."
                    confirm="Salin"
                    tone="white"
                    action={copyAdminTheme}
                    hidden={{ id: t.id }}
                  />
                  {!t.builtin && (
                    <ConfirmAction
                      label="Hapus"
                      title={`Hapus tema ${t.name}?`}
                      message="Booth yang memakai tema ini kembali ke Default. Tidak bisa dibatalkan."
                      confirm="Hapus"
                      action={deleteTheme}
                      hidden={{ id: t.id }}
                    />
                  )}
                </div>
              </>
            }
          />
        ))}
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
