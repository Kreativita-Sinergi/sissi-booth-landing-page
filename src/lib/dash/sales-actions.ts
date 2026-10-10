"use server";

import { revalidatePath } from "next/cache";
import { api } from "./api";
import type { ActionState } from "./action-state";
import { failed, money, str } from "./errors";

/** Aksi server paket, operator, metode bayar, kode tiket & diskon (docs/api.md §10). */

const json = (method: string, body?: unknown): RequestInit => ({ method, body: body === undefined ? undefined : JSON.stringify(body) });

async function run(path: string, init: RequestInit, page: string, message?: string): Promise<ActionState> {
  try {
    await api("owner", path, init);
  } catch (e) {
    return failed(e);
  }
  revalidatePath(page);
  return { ok: true, message };
}

// --- paket & pengaturan cetak ---

export async function savePackage(_: ActionState, f: FormData) {
  const id = str(f, "id");
  const body = { name: str(f, "name"), price: money(f, "price"), sheets: Number(str(f, "sheets") || 0), active: str(f, "active") !== "0" };
  return run(id ? `/owner/packages/${id}` : "/owner/packages", json(id ? "PATCH" : "POST", body), "/dashboard/paket", id ? "Paket disimpan." : "Paket ditambahkan.");
}
export async function setPackageActive(_: ActionState, f: FormData) {
  return run(`/owner/packages/${str(f, "id")}`, json("PATCH", { active: str(f, "active") === "1" }), "/dashboard/paket");
}
export async function deletePackage(_: ActionState, f: FormData) {
  return run(`/owner/packages/${str(f, "id")}`, json("DELETE"), "/dashboard/paket", "Paket dihapus.");
}
export async function savePrintSettings(_: ActionState, f: FormData) {
  return run(
    "/owner/print-settings",
    json("PUT", { extra_sheet_price: money(f, "extra_sheet_price"), max_sheets: Number(str(f, "max_sheets") || 0) }),
    "/dashboard/paket",
    "Pengaturan cetak disimpan.",
  );
}
export async function setBoothPayment(_: ActionState, f: FormData) {
  return run(`/owner/booths/${str(f, "booth_id")}/payment`, json("PUT", { methods: f.getAll("methods").map(String) }), "/dashboard/paket", "Cara bayar disimpan.");
}

// --- operator ---

export async function saveOperator(_: ActionState, f: FormData) {
  const id = str(f, "id");
  const pin = str(f, "pin");
  const body: Record<string, unknown> = {};
  if (!id || f.has("name")) body.name = str(f, "name");
  if (!id || pin) body.pin = pin;
  return run(id ? `/owner/operators/${id}` : "/owner/operators", json(id ? "PATCH" : "POST", body), "/dashboard/operator", id ? "Operator disimpan." : "Operator ditambahkan.");
}
export async function setOperatorActive(_: ActionState, f: FormData) {
  return run(`/owner/operators/${str(f, "id")}`, json("PATCH", { active: str(f, "active") === "1" }), "/dashboard/operator");
}
export async function deleteOperator(_: ActionState, f: FormData) {
  return run(`/owner/operators/${str(f, "id")}`, json("DELETE"), "/dashboard/operator", "Operator dihapus.");
}

// --- kode tiket ---

export async function createBatch(_: ActionState, f: FormData) {
  const until = str(f, "expires_on");
  return run(
    "/owner/ticket-batches",
    json("POST", {
      name: str(f, "name"),
      package_id: str(f, "package_id"),
      count: Number(str(f, "count") || 0),
      // Berlaku sampai akhir hari (WIB) pada tanggal yang dipilih.
      expires_at: until ? `${until}T23:59:59+07:00` : null,
    }),
    "/dashboard/kode",
    "Kode tiket dibuat.",
  );
}
export async function voidBatch(_: ActionState, f: FormData) {
  return run(`/owner/ticket-batches/${str(f, "id")}/void`, json("POST"), "/dashboard/kode", "Sisa kode dibatalkan.");
}
export async function voidCode(_: ActionState, f: FormData) {
  const r = await run(`/owner/ticket-codes/${str(f, "id")}/void`, json("POST"), "/dashboard/kode", "Kode dibatalkan.");
  revalidatePath(`/dashboard/kode/${str(f, "batch_id")}`);
  return r;
}

// --- kode diskon ---

export async function saveDiscount(_: ActionState, f: FormData) {
  const id = str(f, "id");
  const max = str(f, "max_uses");
  const body = {
    code: str(f, "code").toUpperCase(),
    kind: str(f, "kind"),
    value: str(f, "kind") === "percent" ? Number(str(f, "value") || 0) : money(f, "value"),
    max_uses: max ? Number(max) : id ? 0 : null,
    starts_on: str(f, "starts_on"),
    ends_on: str(f, "ends_on"),
  };
  return run(id ? `/owner/discounts/${id}` : "/owner/discounts", json(id ? "PATCH" : "POST", body), "/dashboard/kode", id ? "Kode diskon disimpan." : "Kode diskon dibuat.");
}
export async function setDiscountActive(_: ActionState, f: FormData) {
  return run(`/owner/discounts/${str(f, "id")}`, json("PATCH", { active: str(f, "active") === "1" }), "/dashboard/kode");
}
export async function deleteDiscount(_: ActionState, f: FormData) {
  return run(`/owner/discounts/${str(f, "id")}`, json("DELETE"), "/dashboard/kode", "Kode diskon dihapus.");
}
