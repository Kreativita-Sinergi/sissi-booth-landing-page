"use server";

import { revalidatePath } from "next/cache";
import { api } from "./api";
import type { ActionState } from "./action-state";
import { failed, str } from "./errors";

/** Aksi server tema booth (docs/api.md §9): katalog (admin Sissi) & tampilan per booth (pemilik). */

const json = (method: string, body?: unknown): RequestInit => ({ method, body: body === undefined ? undefined : JSON.stringify(body) });

function themeBody(f: FormData) {
  return {
    name: str(f, "name"),
    description: str(f, "description"),
    colors: { background: str(f, "background"), surface: str(f, "surface"), primary: str(f, "primary"), ink: str(f, "ink") },
    category_ids: f.getAll("category_ids").map(String),
    active: str(f, "active") === "1",
    sort: Number(str(f, "sort") || 0),
  };
}

export async function saveTheme(_: ActionState, f: FormData): Promise<ActionState> {
  const id = str(f, "id");
  try {
    if (id) await api("admin", `/admin/themes/${id}`, json("PATCH", themeBody(f)));
    else await api("admin", "/admin/themes", json("POST", { ...themeBody(f), slug: str(f, "slug").toLowerCase() }));
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/admin/tema");
  return { ok: true, message: id ? "Tema disimpan." : "Tema ditambahkan." };
}

export async function setThemeActive(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    await api("admin", `/admin/themes/${str(f, "id")}`, json("PATCH", { active: str(f, "active") === "1" }));
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/admin/tema");
  return { ok: true };
}

export async function deleteTheme(_: ActionState, f: FormData): Promise<ActionState> {
  try {
    await api("admin", `/admin/themes/${str(f, "id")}`, json("DELETE"));
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/admin/tema");
  return { ok: true, message: "Tema dihapus." };
}

export async function uploadThemePackage(_: ActionState, f: FormData): Promise<ActionState> {
  const file = f.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Pilih file .zip dulu.", fields: { file: "Wajib diisi" } };
  const body = new FormData();
  body.set("file", file, file.name || "tema.zip");
  try {
    await api("admin", `/admin/themes/${str(f, "id")}/package`, { method: "POST", body });
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/admin/tema");
  return { ok: true, message: "Paket tema diunggah." };
}

export async function setBoothAppearance(_: ActionState, f: FormData): Promise<ActionState> {
  const theme = str(f, "theme_id");
  const filter = str(f, "template_filter");
  try {
    await api(
      "owner",
      `/owner/booths/${str(f, "booth_id")}/appearance`,
      json("PATCH", {
        theme_id: theme || null,
        template_filter: filter,
        template_category_ids: filter === "categories" ? f.getAll("category_ids").map(String) : [],
      }),
    );
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/dashboard/booth");
  return { ok: true, message: "Tampilan booth disimpan." };
}
