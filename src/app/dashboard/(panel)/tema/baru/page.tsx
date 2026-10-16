import { Suspense } from "react";
import { ThemeDesigner } from "@/components/dash/theme-designer";
import { ErrorBox, Loading } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { uploadOwnerAsset } from "@/lib/dash/template-actions";
import { createOwnerThemeDesign, saveOwnerThemeDesign } from "@/lib/dash/theme-actions";
import type { TemplateCategory } from "@/lib/dash/types";

/** Tema baru: kanvas kosong bergaya polos, belum ada di server sampai disimpan (draf di browser). */
async function Content() {
  let categories: TemplateCategory[];
  try {
    categories = (await api<{ categories: TemplateCategory[] }>("owner", "/owner/template-categories")).data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return <ThemeDesigner theme={null} role="owner" categories={categories} backHref="/dashboard/tema" save={saveOwnerThemeDesign} create={createOwnerThemeDesign} uploadAsset={uploadOwnerAsset} />;
}

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <Content />
    </Suspense>
  );
}
