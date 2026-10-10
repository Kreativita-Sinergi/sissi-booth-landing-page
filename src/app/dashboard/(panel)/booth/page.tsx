import { Suspense } from "react";
import { MonitorSmartphone } from "lucide-react";
import { ConfirmAction } from "@/components/dash/client";
import { Card, Empty, ErrorBox, Loading, PageHeader, PaperLevel } from "@/components/dash/ui";
import { requestTime } from "@/lib/dash/period";
import { api, ApiError } from "@/lib/dash/api";
import { ago, date, number, rupiah } from "@/lib/dash/format";
import { releaseBooth } from "@/lib/dash/owner-actions";
import type { Booth, BoothAppearance, TemplateCategory, Theme } from "@/lib/dash/types";
import { AppearanceButton } from "@/components/dash/theme-forms";
import { ThemeSwatches } from "@/components/dash/theme-ui";

async function Content() {
  let booths: Booth[], looks: BoothAppearance[], themes: Theme[], categories: TemplateCategory[];
  try {
    const [br, ar, tr, cr] = await Promise.all([
      api<{ booths: Booth[] }>("owner", "/owner/booths?per_page=100"),
      api<{ appearances: BoothAppearance[] }>("owner", "/owner/booth-appearances"),
      api<{ themes: Theme[] }>("owner", "/owner/themes"),
      api<{ categories: TemplateCategory[] }>("owner", "/owner/template-categories"),
    ]);
    booths = br.data.booths;
    looks = ar.data.appearances;
    themes = tr.data.themes;
    categories = cr.data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  const now = await requestTime();
  return (
    <>
      <PageHeader title="Booth saya" subtitle="Laptop/tablet yang memakai lisensimu." />
      {booths.length === 0 ? (
        <Card>
          <Empty icon={MonitorSmartphone} text="Belum ada booth aktif. Aktifkan lisensi di aplikasi: Admin › Lisensi › tempel kunci › AKTIFKAN." />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {booths.map((b) => {
            const online = b.last_seen_at && now - new Date(b.last_seen_at).getTime() < 24 * 3600_000;
            const look = looks.find((a) => a.booth_id === b.id);
            return (
              <Card key={b.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="flex items-center gap-2 font-semibold text-lg">
                      <span className={`size-2.5 shrink-0 rounded-full ${online ? "bg-success-solid" : "bg-edge-strong"}`} />
                      <span className="truncate">{b.name}</span>
                    </h2>
                    <p className="text-sm text-subtle">
                      <span className="capitalize">{b.platform}</span>
                      {b.app_version && ` · versi ${b.app_version}`} · aktif sejak {date(b.created_at)}
                    </p>
                  </div>
                  <ConfirmAction
                    label="Lepas"
                    title={`Lepas booth "${b.name}"?`}
                    message="Booth ini berhenti memakai lisensi dan slotnya kosong lagi, misalnya untuk pindah ke laptop baru."
                    confirm="Lepas booth"
                    action={releaseBooth}
                    hidden={{ id: b.id }}
                  />
                </div>
                {look && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-canvas px-3 py-2.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <ThemeSwatches colors={look.theme.colors} />
                      <div className="min-w-0 text-sm">
                        <p className="font-medium">
                          Tema {look.theme.name}
                          {look.theme_locked && <span className="ml-1.5 text-xs font-normal text-subtle">(paket harian)</span>}
                        </p>
                        <p className="truncate text-xs text-subtle">
                          Frame:{" "}
                          {look.template_filter === "all"
                            ? "semua template"
                            : look.template_filter === "theme"
                              ? "sesuai tema"
                              : categories
                                  .filter((c) => look.template_category_ids.includes(c.id))
                                  .map((c) => c.name)
                                  .join(", ")}
                        </p>
                      </div>
                    </div>
                    <AppearanceButton boothName={b.name} appearance={look} themes={themes} categories={categories} />
                  </div>
                )}
                <div className="mt-4">
                  <p className="mb-1 text-xs font-medium text-subtle">Sisa kertas</p>
                  <PaperLevel left={b.paper_left} capacity={b.paper_capacity} />
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-canvas p-2">
                    <dt className="text-subtle">Online</dt>
                    <dd className="font-semibold">{ago(b.last_seen_at, now)}</dd>
                  </div>
                  <div className="rounded-xl bg-canvas p-2">
                    <dt className="text-subtle">Sesi 30 hari</dt>
                    <dd className="font-semibold">{number(b.transactions_30d)}</dd>
                  </div>
                  <div className="rounded-xl bg-canvas p-2">
                    <dt className="text-subtle">Pendapatan</dt>
                    <dd className="font-semibold">{rupiah(b.revenue_30d)}</dd>
                  </div>
                </dl>
              </Card>
            );
          })}
        </div>
      )}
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
