import Link from "next/link";
import { Suspense } from "react";
import { ConfirmAction } from "@/components/dash/client";
import { EditCategoryButton, NewCategoryButton } from "@/components/dash/template-categories";
import { TemplateTabs } from "@/components/dash/template-tabs";
import { Card, ErrorBox, Loading, PageHeader, Table } from "@/components/dash/ui";
import { api, ApiError } from "@/lib/dash/api";
import { deleteCategory } from "@/lib/dash/template-actions";
import type { TemplateCategory } from "@/lib/dash/types";

async function Content() {
  let categories: TemplateCategory[];
  try {
    categories = (await api<{ categories: TemplateCategory[] }>("admin", "/admin/template-categories")).data.categories;
  } catch (e) {
    if (e instanceof ApiError) return <ErrorBox message={e.message} />;
    throw e;
  }
  return (
    <>
      <PageHeader
        title="Template bawaan"
        subtitle="Kategori dipakai untuk menyaring template di dashboard pemilik dan memilih frame yang cocok dengan tema booth."
        actions={<NewCategoryButton />}
      />
      <TemplateTabs active="/admin/template/kategori" />
      <Card>
        <Table head={["Nama", "Slug", "Urutan", "Template bawaan", ""]} empty={categories.length === 0}>
          {categories.map((c) => (
            <tr key={c.id}>
              <td className="font-medium">{c.name}</td>
              <td className="font-mono text-xs text-subtle">{c.slug}</td>
              <td className="tabular-nums">{c.sort}</td>
              <td className="tabular-nums">
                {c.templates > 0 ? (
                  <Link href={`/admin/template?category=${c.slug}`} className="text-primary hover:underline">
                    {c.templates} template
                  </Link>
                ) : (
                  <span className="text-subtle">0</span>
                )}
              </td>
              <td>
                <div className="flex justify-end gap-2">
                  <EditCategoryButton category={c} />
                  <ConfirmAction
                    label="Hapus"
                    title={`Hapus kategori ${c.name}?`}
                    message="Template yang memakai kategori ini tidak ikut terhapus, hanya label kategorinya yang lepas."
                    confirm="Hapus"
                    action={deleteCategory}
                    hidden={{ id: c.id }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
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
