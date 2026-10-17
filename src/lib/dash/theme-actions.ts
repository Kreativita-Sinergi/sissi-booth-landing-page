"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api, type Role } from "./api";
import type { ActionState } from "./action-state";
import { failed, str } from "./errors";
import type { Theme } from "./types";

/**
 * Aksi server tema booth (docs/api.md §9): katalog admin Sissi (`/admin/themes`), tema buatan pemilik
 * (`/owner/themes`), dan tampilan per booth (pemilik).
 */

const BASE: Record<Role, { api: string; page: string }> = {
  owner: { api: "/owner/themes", page: "/dashboard/tema" },
  admin: { api: "/admin/themes", page: "/admin/tema" },
};

const json = (method: string, body?: unknown): RequestInit => ({ method, body: body === undefined ? undefined : JSON.stringify(body) });

/** Hasil simpan editor: tema baru mendapat id (lalu editor pindah ke halamannya). */
export type DesignResult = ActionState & { id?: string };

/** Slug admin dari nama (+ akhiran acak agar unik). */
function slugOf(name: string) {
  const base = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "tema";
  return `${base}-${Math.random().toString(36).slice(2, 6)}`;
}

/** Tema baru dari editor (belum pernah disimpan): `payload` = JSON isi editor. Admin: nonaktif dulu. */
async function createDesign(role: Role, payload: string): Promise<DesignResult> {
  try {
    const body = JSON.parse(payload) as Record<string, unknown>;
    if (role === "admin") Object.assign(body, { slug: slugOf(String(body.name ?? "")), active: false });
    const id = (await api<Theme>(role, BASE[role].api, json("POST", body))).data.id;
    revalidatePath(BASE[role].page);
    return { ok: true, id, message: "Tema disimpan." };
  } catch (e) {
    return failed(e);
  }
}

async function copy(role: Role, f: FormData): Promise<ActionState> {
  let id: string;
  try {
    id = (await api<Theme>(role, `${BASE[role].api}/${str(f, "id")}/copy`, json("POST"))).data.id;
  } catch (e) {
    return failed(e);
  }
  revalidatePath(BASE[role].page);
  redirect(`${BASE[role].page}/${id}`);
}

async function remove(role: Role, f: FormData): Promise<ActionState> {
  try {
    await api(role, `${BASE[role].api}/${str(f, "id")}`, json("DELETE"));
  } catch (e) {
    return failed(e);
  }
  revalidatePath(BASE[role].page);
  return { ok: true, message: "Tema dihapus." };
}

/** Simpan isi editor tema: `payload` = JSON {name, description, colors, style, attract, category_ids, active?}. */
async function saveDesign(role: Role, id: string, payload: string): Promise<ActionState> {
  try {
    await api(role, `${BASE[role].api}/${id}`, { method: "PATCH", body: payload });
  } catch (e) {
    return failed(e);
  }
  revalidatePath(BASE[role].page, "layout");
  return { ok: true, message: "Tema disimpan." };
}

export async function createAdminThemeDesign(payload: string) {
  return createDesign("admin", payload);
}
export async function createOwnerThemeDesign(payload: string) {
  return createDesign("owner", payload);
}
export async function copyAdminTheme(_: ActionState, f: FormData) {
  return copy("admin", f);
}
export async function copyOwnerTheme(_: ActionState, f: FormData) {
  return copy("owner", f);
}
export async function deleteTheme(_: ActionState, f: FormData) {
  return remove("admin", f);
}
export async function deleteOwnerTheme(_: ActionState, f: FormData) {
  return remove("owner", f);
}
export async function saveAdminThemeDesign(id: string, payload: string) {
  return saveDesign("admin", id, payload);
}
export async function saveOwnerThemeDesign(id: string, payload: string) {
  return saveDesign("owner", id, payload);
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
        accent: str(f, "accent"),
      }),
    );
  } catch (e) {
    return failed(e);
  }
  revalidatePath("/dashboard/booth");
  return { ok: true, message: "Tampilan booth disimpan." };
}
