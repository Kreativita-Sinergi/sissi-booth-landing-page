import { Suspense } from "react";
import { Plus } from "lucide-react";
import { TemplateTabs } from "@/components/dash/template-tabs";
import { TemplateFilters } from "@/components/dash/template-filters";
import { TemplateGrid } from "@/components/dash/template-list";
import { ErrorBox, LinkButton, Loading, PageHeader, Pagination } from "@/components/dash/ui";
import { api, ApiError, qs } from "@/lib/dash/api";
import type { SP } from "@/lib/dash/period";
import { deleteAdminTemplate, setAdminTemplateActive } from "@/lib/dash/template-actions";
import type { FrameTemplate, TemplateCategory } from "@/lib/dash/types";

async function Content({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  let res, categories: TemplateCategory[];
  try {
    const [tr, cr] = await Promise.all([
      api<{ templates: FrameTemplate[] }>("admin", `/admin/templates${qs({ category: sp.category, format: sp.format, q: sp.q, page: sp.page, per_page: 24 })}`),
      api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories"),
    ]);
    res = tr;
    categories = cr.data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <>
      <PageHeader
        title="Template bawaan"
        subtitle="Bingkai dari tim Sissi yang tersedia untuk semua pemilik booth. Nonaktif = hilang dari semua pemilik."
        actions={
          <LinkButton href="/admin/template/baru" tone="blue" icon={Plus}>
            Buat template
          </LinkButton>
        }
      />
      <TemplateTabs active="/admin/template" />
      <TemplateFilters base="/admin/template" sp={sp} categories={categories} />
      <TemplateGrid
        templates={res.data.templates}
        editBase="/admin/template"
        setActive={setAdminTemplateActive}
        remove={deleteAdminTemplate}
        canEdit={() => true}
        emptyText={sp.q || sp.category || sp.format ? "Tidak ada template yang cocok dengan filter." : "Belum ada template bawaan."}
      />
      <Pagination page={res.meta.page} perPage={res.meta.per_page} total={res.meta.total} base="/admin/template" params={sp} inCard={false} />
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
