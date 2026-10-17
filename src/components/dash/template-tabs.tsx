import { PageTabs } from "@/components/dash/ui";
import { api } from "@/lib/dash/api";
import type { FrameTemplate, TemplateCategory } from "@/lib/dash/types";

/** Tab admin Template bawaan: daftar template | kategori (halaman terpisah agar daftar panjang tetap rapi). */
export async function TemplateTabs({ active }: { active: "/admin/template" | "/admin/template/kategori" }) {
  // Jumlah total tanpa filter (per_page 1 = cukup baca meta).
  const [t, c] = await Promise.all([
    api<{ templates: FrameTemplate[] }>("admin", "/admin/templates?per_page=1").catch(() => null),
    api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories").catch(() => null),
  ]);
  return (
    <PageTabs
      active={active}
      tabs={[
        { href: "/admin/template", label: "Template", count: t?.meta.total },
        { href: "/admin/template/kategori", label: "Kategori", count: c?.data.categories.length },
      ]}
    />
  );
}
