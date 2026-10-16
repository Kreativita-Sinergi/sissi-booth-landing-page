import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ThemeDesigner } from "@/components/dash/theme-designer";
import { ErrorBox, Loading } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { uploadAdminAsset } from "@/lib/dash/template-actions";
import { createAdminThemeDesign, saveAdminThemeDesign } from "@/lib/dash/theme-actions";
import type { TemplateCategory, Theme } from "@/lib/dash/types";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let theme: Theme, categories: TemplateCategory[];
  try {
    const [tr, cr] = await Promise.all([
      api<Theme>("admin", `/admin/themes/${encodeURIComponent(id)}`),
      api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories"),
    ]);
    theme = tr.data;
    categories = cr.data.categories;
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400)) notFound();
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return <ThemeDesigner key={`${theme.id}-${theme.easy ? "mudah" : "lanjutan"}`} theme={theme} role="admin" categories={categories} backHref="/admin/tema" save={saveAdminThemeDesign} create={createAdminThemeDesign} uploadAsset={uploadAdminAsset} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}
