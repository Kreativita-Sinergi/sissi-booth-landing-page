"use client";

import { startTransition, useActionState, useState } from "react";
import { KeyRound, Plus, Ticket } from "lucide-react";
import { cn } from "@/components/shared/cn";
import type { ActionState } from "@/lib/dash/action-state";
import { createBatch, saveDiscount, saveOperator, savePackage, savePrintSettings, setBoothPayment } from "@/lib/dash/sales-actions";
import type { BoothPayment, DiscountCode, Operator, PayMethod, PrintSettings, SalesPackage } from "@/lib/dash/types";
import { ActionForm, Button, DialogAction, DialogFooter, Field, SubmitButton, Switch } from "./client";
import { DateInput, Select } from "./pickers";

function Footer({ close, label = "Simpan" }: { close: () => void; label?: string }) {
  return (
    <DialogFooter>
      <Button type="button" onClick={close}>
        Batal
      </Button>
      <SubmitButton>{label}</SubmitButton>
    </DialogFooter>
  );
}

// --- paket ---

/** Tambah / ubah paket cetak. */
export function PackageFormButton({ pkg }: { pkg?: SalesPackage }) {
  return (
    <DialogAction
      label={pkg ? "Ubah" : "Tambah paket"}
      title={pkg ? `Ubah paket ${pkg.name}` : "Paket baru"}
      tone={pkg ? "white" : "blue"}
      small
      icon={pkg ? undefined : <Plus className="size-4" strokeWidth={2} />}
    >
      {(close) => (
        <ActionForm action={savePackage} onDone={(s) => s.ok && close()}>
          {(s) => (
            <div className="flex flex-col gap-3">
              {pkg && <input type="hidden" name="id" value={pkg.id} />}
              <Field label="Nama paket" name="name" defaultValue={pkg?.name} placeholder="mis. Strip 2 lembar" required maxLength={40} error={s.fields?.name} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Harga (Rp)" name="price" inputMode="numeric" defaultValue={pkg ? String(pkg.price) : ""} placeholder="30000" required error={s.fields?.price} />
                <Field
                  label="Lembar termasuk"
                  name="sheets"
                  type="number"
                  min={1}
                  max={20}
                  defaultValue={pkg ? String(pkg.sheets) : "1"}
                  required
                  error={s.fields?.sheets}
                  hint="1 lembar strip = 2 strip kembar"
                />
              </div>
              <Footer close={close} />
            </div>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

/** Harga lembar tambahan & batas lembar per sesi. */
export function PrintSettingsForm({ settings }: { settings: PrintSettings }) {
  return (
    <ActionForm action={savePrintSettings}>
      {(s) => (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Harga per lembar tambahan (Rp)"
              name="extra_sheet_price"
              inputMode="numeric"
              defaultValue={String(settings.extra_sheet_price)}
              error={s.fields?.extra_sheet_price}
              hint="Ditawarkan ke tamu di awal & di layar hasil. 0 = gratis."
            />
            <Field
              label="Batas lembar per sesi"
              name="max_sheets"
              type="number"
              min={1}
              max={20}
              defaultValue={String(settings.max_sheets)}
              error={s.fields?.max_sheets}
              hint="Termasuk lembar dari paket."
            />
          </div>
          {s.ok && s.message && <p className="text-sm text-success">{s.message}</p>}
          <div>
            <SubmitButton small>Simpan pengaturan</SubmitButton>
          </div>
        </div>
      )}
    </ActionForm>
  );
}

const METHODS: [PayMethod, string][] = [
  ["cash", "Tunai"],
  ["qris", "QRIS"],
  ["ticket", "Kode tiket"],
];

/** Sakelar cara bayar per booth (langsung tersimpan; minimal satu). */
export function PaymentToggles({ booth }: { booth: BoothPayment }) {
  const [state, run, pending] = useActionState(setBoothPayment, {} as ActionState);
  const [methods, setMethods] = useState<PayMethod[]>(booth.methods);
  const toggle = (m: PayMethod, on: boolean) => {
    const next = on ? [...methods, m] : methods.filter((x) => x !== m);
    if (next.length === 0) return;
    setMethods(next);
    const f = new FormData();
    f.set("booth_id", booth.booth_id);
    next.forEach((x) => f.append("methods", x));
    startTransition(() => run(f));
  };
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-2" title={state.ok === false ? state.message : undefined}>
      {METHODS.map(([k, label]) => (
        <label key={k} className="inline-flex items-center gap-2 text-sm">
          <Switch checked={methods.includes(k)} onChange={(v) => toggle(k, v)} label={label} disabled={pending || (methods.length === 1 && methods.includes(k))} />
          {label}
        </label>
      ))}
    </span>
  );
}

// --- operator ---

/** Tambah operator / ganti nama & PIN. */
export function OperatorFormButton({ operator }: { operator?: Operator }) {
  return (
    <DialogAction
      label={operator ? "Ganti PIN" : "Tambah operator"}
      title={operator ? `Ubah ${operator.name}` : "Operator baru"}
      tone={operator ? "white" : "blue"}
      small
      icon={operator ? <KeyRound className="size-4" strokeWidth={2} /> : <Plus className="size-4" strokeWidth={2} />}
    >
      {(close) => (
        <ActionForm action={saveOperator} onDone={(s) => s.ok && close()}>
          {(s) => (
            <div className="flex flex-col gap-3">
              {operator && <input type="hidden" name="id" value={operator.id} />}
              <Field label="Nama" name="name" defaultValue={operator?.name} placeholder="mis. Dina" required maxLength={40} error={s.fields?.name} />
              <Field
                label={operator ? "PIN baru (kosongkan bila tetap)" : "PIN"}
                name="pin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                pattern="[0-9]{4,6}"
                required={!operator}
                placeholder="4–6 angka"
                error={s.fields?.pin}
                hint="Dipakai operator untuk membuka pembayaran tunai di booth (tetap bisa dicek tanpa internet)."
              />
              <Footer close={close} />
            </div>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

// --- kode tiket ---

/** Buat batch kode tiket untuk satu paket. */
export function BatchFormButton({ packages }: { packages: SalesPackage[] }) {
  const usable = packages.filter((p) => p.active);
  return (
    <DialogAction label="Buat kode tiket" title="Buat kode tiket" tone="blue" small icon={<Ticket className="size-4" strokeWidth={2} />}>
      {(close) => (
        <ActionForm action={createBatch} onDone={(s) => s.ok && close()}>
          {(s) => (
            <div className="flex flex-col gap-3">
              {usable.length === 0 ? (
                <p className="rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning">Buat paket aktif dulu di halaman Paket & harga.</p>
              ) : (
                <>
                  <div className="flex flex-col gap-1.5 text-sm font-medium">
                    Paket
                    <Select
                      name="package_id"
                      label="Paket"
                      options={usable.map((p) => ({ value: p.id, label: `${p.name} · Rp${p.price.toLocaleString("id-ID")} · ${p.sheets} lembar` }))}
                      invalid={!!s.fields?.package_id}
                    />
                    {s.fields?.package_id && <span className="text-xs font-normal text-danger">{s.fields.package_id}</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Jumlah kode" name="count" type="number" min={1} max={500} defaultValue="20" required error={s.fields?.count} />
                    <div className="flex flex-col gap-1.5 text-sm font-medium">
                      Berlaku sampai <span className="-mt-1 text-xs font-normal text-subtle">(opsional)</span>
                      <DateInput name="expires_on" label="Berlaku sampai" invalid={!!s.fields?.expires_at} />
                      {s.fields?.expires_at && <span className="text-xs font-normal text-danger">{s.fields.expires_at}</span>}
                    </div>
                  </div>
                  <Field label="Catatan" name="name" maxLength={40} placeholder="mis. Kasir pintu masuk" error={s.fields?.name} />
                  <p className="text-xs text-subtle">Setiap kode sekali pakai. Kode dijual di kasir, tamu mengetiknya di booth. Booth menyimpan daftar kode sehingga tetap bisa dicek tanpa internet.</p>
                </>
              )}
              <Footer close={close} label="Buat kode" />
            </div>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

// --- kode diskon ---

/** Tambah / ubah kode diskon. */
export function DiscountFormButton({ discount }: { discount?: DiscountCode }) {
  const [kind, setKind] = useState<"percent" | "amount">(discount?.kind ?? "percent");
  return (
    <DialogAction
      label={discount ? "Ubah" : "Buat kode diskon"}
      title={discount ? `Ubah ${discount.code}` : "Kode diskon baru"}
      tone={discount ? "white" : "blue"}
      small
      icon={discount ? undefined : <Plus className="size-4" strokeWidth={2} />}
    >
      {(close) => (
        <ActionForm action={saveDiscount} onDone={(s) => s.ok && close()}>
          {(s) => (
            <div className="flex flex-col gap-3">
              {discount && <input type="hidden" name="id" value={discount.id} />}
              <input type="hidden" name="kind" value={kind} />
              <Field
                label="Kode"
                name="code"
                defaultValue={discount?.code}
                placeholder="mis. HEMAT10"
                required
                pattern="[A-Za-z0-9\-]{3,20}"
                className="uppercase"
                error={s.fields?.code}
                hint="3–20 huruf/angka, diketik tamu di booth."
              />
              <div className="flex flex-col gap-1.5 text-sm font-medium">
                Potongan
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-canvas p-1">
                  {(
                    [
                      ["percent", "Persen (%)"],
                      ["amount", "Rupiah"],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={kind === k}
                      onClick={() => setKind(k)}
                      className={cn("rounded-md py-1.5 text-sm", kind === k ? "bg-surface font-medium text-primary shadow-card" : "text-subtle hover:text-fg")}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label={kind === "percent" ? "Besar potongan (%)" : "Besar potongan (Rp)"}
                  name="value"
                  inputMode="numeric"
                  defaultValue={discount ? String(discount.value) : ""}
                  placeholder={kind === "percent" ? "10" : "5000"}
                  required
                  error={s.fields?.value}
                />
                <Field
                  label="Batas pemakaian"
                  name="max_uses"
                  type="number"
                  min={1}
                  defaultValue={discount?.max_uses ? String(discount.max_uses) : ""}
                  placeholder="Tanpa batas"
                  error={s.fields?.max_uses}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5 text-sm font-medium">
                  Mulai berlaku
                  <DateInput name="starts_on" label="Mulai berlaku" defaultValue={discount?.starts_on ?? undefined} invalid={!!s.fields?.starts_on} />
                </div>
                <div className="flex flex-col gap-1.5 text-sm font-medium">
                  Sampai
                  <DateInput name="ends_on" label="Sampai" defaultValue={discount?.ends_on ?? undefined} invalid={!!s.fields?.ends_on} />
                  {s.fields?.ends_on && <span className="text-xs font-normal text-danger">{s.fields.ends_on}</span>}
                </div>
              </div>
              <Footer close={close} />
            </div>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}
