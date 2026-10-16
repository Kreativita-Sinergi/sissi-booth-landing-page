import { Suspense } from "react";
import { ThemeDesigner } from "@/components/dash/theme-designer";
import { ErrorBox, Loading } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { uploadAdminAsset } from "@/lib/dash/template-actions";
import { createAdminThemeDesign, saveAdminThemeDesign } from "@/lib/dash/theme-actions";
import type { TemplateCategory } from "@/lib/dash/types";

/** Tema baru: kanvas kosong bergaya polos, belum ada di server sampai disimpan (draf di browser). */
async function Content() {
  let categories: TemplateCategory[];
  try {
    categories = (await api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories")).data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return <ThemeDesigner theme={null} role="admin" categories={categories} backHref="/admin/tema" save={saveAdminThemeDesign} create={createAdminThemeDesign} uploadAsset={uploadAdminAsset} />;
}

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <Content />
    </Suspense>
  );
}
