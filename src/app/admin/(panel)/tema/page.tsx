import { Suspense } from "react";
import { ActionSwitch, ConfirmAction } from "@/components/dash/client";
import { ThemeFormButton, ThemePackageButton } from "@/components/dash/theme-forms";
import { ThemePreview } from "@/components/dash/theme-ui";
import { ErrorBox, Loading, PageHeader } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { deleteTheme, setThemeActive } from "@/lib/dash/theme-actions";
import type { TemplateCategory, Theme } from "@/lib/dash/types";

async function Content() {
  let themes: Theme[], categories: TemplateCategory[];
  try {
    const [tr, cr] = await Promise.all([
      api<{ themes: Theme[] }>("admin", "/admin/themes"),
      api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories"),
    ]);
    themes = tr.data.themes;
    categories = cr.data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <>
      <PageHeader
        title="Tema booth"
        subtitle="Paket tampilan aplikasi booth. Pemilik memilih tema per booth; paket harian selalu Default."
        actions={<ThemeFormButton categories={categories} />}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {themes.map((t) => (
          <article key={t.id} className={`flex min-w-0 flex-col overflow-hidden rounded-xl border border-edge bg-surface shadow-card ${t.active ? "" : "opacity-75"}`}>
            <div className="border-b border-edge bg-canvas p-4">
              <ThemePreview colors={t.colors} name={t.name} className="aspect-[2/1] shadow-card" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <h2 className="min-w-0 truncate font-semibold">{t.name}</h2>
                <span className="flex shrink-0 gap-1">
                  {t.builtin && <span className="rounded-full bg-info-soft px-2 py-0.5 text-xs font-medium text-info ring-1 ring-inset ring-info/20">Bawaan aplikasi</span>}
                  {!t.active && <span className="rounded-full bg-canvas px-2 py-0.5 text-xs font-medium text-subtle ring-1 ring-inset ring-edge">Nonaktif</span>}
                </span>
              </div>
              {t.description && <p className="text-sm text-subtle">{t.description}</p>}
              <p className="text-xs text-subtle">
                <span className="font-mono">{t.slug}</span> · {t.booths ?? 0} booth · frame: {t.categories.map((c) => c.name).join(", ") || "—"}
                {t.package_url && ` · paket v${t.version}`}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                <ActionSwitch action={setThemeActive} id={t.id} active={t.active} label={`Aktifkan ${t.name}`} />
                <div className="flex flex-wrap gap-2">
                  <ThemeFormButton theme={t} categories={categories} />
                  <ThemePackageButton theme={t} />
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
              </div>
            </div>
          </article>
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
