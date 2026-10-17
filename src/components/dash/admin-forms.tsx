"use client";

import { useState } from "react";
import { KeyRound, Plus, RefreshCw, WalletCards } from "lucide-react";
import {
  changeAdminPassword,
  createAdmin,
  createLicense,
  createOwner,
  extendLicense,
  recordPayment,
  resetOwnerPassword,
  rotateKey,
  updateLicense,
  updateOwner,
} from "@/lib/dash/admin-actions";
import type { ActionState } from "@/lib/dash/action-state";
import { date, PLAN_LABEL, TIER_LABEL, waLink, TIER_OPTIONS } from "@/lib/dash/format";
import type { License, OwnerProfile } from "@/lib/dash/types";
import { ActionForm, Button, CopyButton, DateField, Dialog, DialogAction, DialogFooter, Field, SelectField, SubmitButton, TextArea } from "./client";
import { todayYmd } from "./pickers";

const PLANS = [
  { value: "monthly", label: "Bulanan" },
  { value: "yearly", label: "Tahunan" },
  { value: "weekly", label: "Mingguan" },
  { value: "daily", label: "Harian" },
];

const Actions = DialogFooter;

export function NewOwnerButton() {
  return (
    <DialogAction label="Tambah pemilik" title="Tambah pemilik booth" tone="blue" icon={<Plus className="size-4" strokeWidth={2} />}>
      {(close) => (
        <ActionForm action={createOwner}>
          {(s) => (
            <>
              <Field label="Nama" name="name" placeholder="mis. Rani Photobooth" required error={s.fields?.name} />
              <Field label="Email (untuk masuk dashboard)" name="email" placeholder="mis. rani@email.com" type="email" required error={s.fields?.email} />
              <Field label="No. WhatsApp" name="phone" inputMode="tel" placeholder="0812…" error={s.fields?.phone} />
              <Field label="Kata sandi awal" name="password" placeholder="mis. booth2026" required error={s.fields?.password} hint="Min. 8 karakter, berisi huruf & angka. Berikan ke pemilik lewat WA." />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Simpan</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

export function EditOwnerButton({ owner }: { owner: OwnerProfile }) {
  return (
    <DialogAction label="Ubah profil" title="Ubah profil pemilik" small>
      {(close) => (
        <ActionForm action={updateOwner} onDone={close}>
          {(s) => (
            <>
              <input type="hidden" name="id" value={owner.id} />
              <Field label="Nama" name="name" placeholder="mis. Rani Photobooth" defaultValue={owner.name} required error={s.fields?.name} />
              <Field label="Email" name="email" placeholder="mis. rani@email.com" type="email" defaultValue={owner.email} required error={s.fields?.email} />
              <Field label="No. WhatsApp" name="phone" placeholder="mis. 081234567890" defaultValue={owner.phone} error={s.fields?.phone} />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Simpan</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

export function ResetPasswordButton({ ownerId }: { ownerId: string }) {
  return (
    <DialogAction label="Reset sandi" title="Reset kata sandi pemilik" small>
      {(close) => (
        <ActionForm action={resetOwnerPassword} onDone={close}>
          {(s) => (
            <>
              <input type="hidden" name="id" value={ownerId} />
              <Field label="Kata sandi baru" name="password" placeholder="mis. sandibaru1" required error={s.fields?.password} hint="Min. 8 karakter, huruf & angka." />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Ganti sandi</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

/** Kunci lisensi hanya ditampilkan sekali — tampilkan dengan tombol salin & kirim WA. */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://booth.sissi.id").replace(/\/+$/, "");

/** Pesan WhatsApp ke pemilik berisi kunci lisensi: cara pasang, untuk berapa booth, dan kunci baru bisa dibuat sendiri
 *  di dashboard (menu Langganan) bila hilang / pindah laptop. */
function keyMessage(owner: OwnerProfile, key: string, d: Record<string, string>) {
  const paket = d.plan ? `Paket ${TIER_LABEL[d.tier ?? "pro"] ?? "Pro"} · ${PLAN_LABEL[d.plan] ?? d.plan}` : "";
  const sampai = d.ends_at ? `, berlaku sampai ${date(d.ends_at)}` : "";
  const booth = d.max_devices ? ` untuk ${d.max_devices} booth` : "";
  return [
    d.rotated
      ? `Halo ${owner.name}, ini kunci lisensi Sissi Booth kamu yang *baru*. Kunci lama sudah tidak bisa dipakai untuk aktivasi; booth yang sudah aktif tetap jalan.`
      : `Halo ${owner.name}, lisensi Sissi Booth kamu sudah aktif${paket ? ` (${paket}${sampai})` : ""}.`,
    "",
    "Kunci lisensi:",
    key,
    "",
    "Cara pasang di laptop booth:",
    "1. Buka aplikasi Sissi Booth, ketuk pojok kanan atas layar 5× lalu masukkan PIN admin (bawaan: 123456).",
    "2. Buka menu Lisensi, tempel kunci di atas, isi nama booth, tekan AKTIFKAN.",
    "",
    `Kunci ini bisa dipakai${booth}. Simpan baik-baik ya, kunci tidak bisa dilihat lagi.`,
    `Kalau kunci hilang atau mau pindah laptop: lepas lisensi di laptop lama (aplikasi › Lisensi › LEPAS LISENSI), lalu buat kunci baru sendiri di dashboard ${SITE}/dashboard/langganan (menu Langganan › Kunci baru). Masuk dengan email ${owner.email}.`,
  ].join("\n");
}

function KeyResult({ s, owner, onClose }: { s: ActionState; owner?: OwnerProfile; onClose: () => void }) {
  const key = s.data?.key ?? "";
  const wa = owner ? waLink(owner.phone, keyMessage(owner, key, s.data ?? {})) : null;
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm">{s.message} Simpan sekarang — kunci ini <b>tidak bisa dilihat lagi</b> setelah dialog ditutup.</p>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-edge bg-canvas px-4 py-3">
        <code className="font-mono text-lg font-semibold tracking-wide">{key}</code>
        <CopyButton text={key} />
      </div>
      {s.data?.ends_at && <p className="text-sm text-subtle">Berlaku sampai {date(s.data.ends_at)}.</p>}
      <Actions>
        <Button type="button" onClick={onClose}>Tutup</Button>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-lg border border-edge-strong bg-surface px-4 text-sm font-medium shadow-card hover:bg-canvas">
            Kirim via WA
          </a>
        )}
      </Actions>
    </div>
  );
}

export function NewLicenseButton({ owner }: { owner: OwnerProfile }) {
  const [result, setResult] = useState<ActionState | null>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
    setResult(null);
  };
  return (
    <>
      <Button type="button" tone="blue" small onClick={() => setOpen(true)}>
        <KeyRound className="size-4" strokeWidth={2} /> Buat lisensi
      </Button>
      <Dialog open={open} onClose={close} title={result ? "Kunci lisensi" : "Buat lisensi"}>
        {result ? (
          <KeyResult s={result} owner={owner} onClose={close} />
        ) : (
          <ActionForm action={createLicense} onDone={setResult}>
            {(s) => (
              <>
                <input type="hidden" name="owner_id" value={owner.id} />
                <div className="grid grid-cols-2 gap-3">
                  <SelectField label="Durasi" name="plan" options={PLANS} error={s.fields?.plan} />
                  <SelectField label="Tingkat paket" name="tier" defaultValue="pro" options={TIER_OPTIONS} error={s.fields?.tier} />
                </div>
                <p className="-mt-1 text-xs text-subtle">Harian & mingguan = Paket Acara, selalu setara Pro (pilihan tingkat diabaikan).</p>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Jumlah periode" name="periods" placeholder="1" type="number" min={1} max={36} defaultValue={1} error={s.fields?.periods} />
                  <Field label="Maks. booth" name="max_devices" placeholder="1" type="number" min={1} max={100} defaultValue={1} error={s.fields?.max_devices} />
                </div>
                <p className="text-xs text-subtle">Belum ada pembayaran? Catat lewat tombol “Catat pembayaran” setelah transfer masuk.</p>
                <Actions>
                  <Button type="button" onClick={close}>Batal</Button>
                  <SubmitButton>Buat lisensi</SubmitButton>
                </Actions>
              </>
            )}
          </ActionForm>
        )}
      </Dialog>
    </>
  );
}

export function RotateKeyButton({
  license,
  owner,
  action = rotateKey,
}: {
  license: License;
  owner?: OwnerProfile;
  /** Server action pembuat kunci (bawaan: admin; dashboard pemilik memakai `rotateOwnerKey`). */
  action?: (s: ActionState, f: FormData) => Promise<ActionState>;
}) {
  const [result, setResult] = useState<ActionState | null>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
    setResult(null);
  };
  return (
    <>
      <Button type="button" small onClick={() => setOpen(true)}>
        <RefreshCw className="size-4" strokeWidth={2} /> Kunci baru
      </Button>
      <Dialog open={open} onClose={close} title={result ? "Kunci lisensi baru" : "Buat kunci baru?"}>
        {result ? (
          <KeyResult s={result} owner={owner} onClose={close} />
        ) : (
          <ActionForm action={action} onDone={setResult}>
            {() => (
              <>
                <input type="hidden" name="id" value={license.id} />
                <p className="text-sm">Kunci lama (…{license.key_hint.slice(-4)}) langsung tidak berlaku untuk aktivasi baru. Booth yang sudah aktif tetap jalan.</p>
                <Actions>
                  <Button type="button" onClick={close}>Batal</Button>
                  <SubmitButton tone="pink">Buat kunci baru</SubmitButton>
                </Actions>
              </>
            )}
          </ActionForm>
        )}
      </Dialog>
    </>
  );
}

export function ExtendLicenseButton({ license }: { license: License }) {
  return (
    <DialogAction label="Perpanjang" title="Perpanjang lisensi (tanpa catat bayar)" small>
      {(close) => (
        <ActionForm action={extendLicense} onDone={close}>
          {(s) => (
            <>
              <input type="hidden" name="id" value={license.id} />
              <p className="text-sm text-subtle">Untuk perpanjangan berbayar, pakai “Catat pembayaran” agar masuk laporan pendapatan.</p>
              <SelectField label="Paket" name="plan" options={PLANS} defaultValue={license.plan} />
              <Field label="Jumlah periode" name="periods" placeholder="1" type="number" min={1} max={36} defaultValue={1} error={s.fields?.periods} />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Perpanjang</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

export function LicenseSettingsButton({ license }: { license: License }) {
  return (
    <DialogAction label="Atur" title="Atur lisensi" small>
      {(close) => (
        <ActionForm action={updateLicense} onDone={close}>
          {(s) => (
            <>
              <input type="hidden" name="id" value={license.id} />
              <SelectField
                label="Status"
                name="status"
                defaultValue={license.status === "suspended" ? "suspended" : "active"}
                options={[
                  { value: "active", label: "Aktif" },
                  { value: "suspended", label: "Ditangguhkan (booth berhenti)" },
                ]}
              />
              {license.plan === "daily" || license.plan === "weekly" ? (
                <p className="text-sm text-subtle">Tingkat paket: Pro (Paket Acara harian/mingguan selalu setara Pro).</p>
              ) : (
                <SelectField label="Tingkat paket" name="tier" defaultValue={license.tier ?? "pro"} options={TIER_OPTIONS} error={s.fields?.tier} />
              )}
              <Field label="Maks. booth" name="max_devices" placeholder="1" type="number" min={1} max={100} defaultValue={license.max_devices} error={s.fields?.max_devices} />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Simpan</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

/** Catat pembayaran langganan (opsional sekaligus perpanjang lisensi). */
export function RecordPaymentButton({
  owners,
  ownerId,
  licenses,
  small,
}: {
  /** Daftar pemilik untuk dipilih (halaman pembayaran); kosong bila ownerId sudah pasti. */
  owners?: { id: string; name: string }[];
  ownerId?: string;
  licenses?: License[];
  small?: boolean;
}) {
  const licOptions = [
    { value: "", label: "Tanpa perpanjangan" },
    ...(licenses ?? []).map((l) => ({ value: l.id, label: `…${l.key_hint.slice(-4)} · s/d ${date(l.ends_at)}` })),
  ];
  return (
    <DialogAction label="Catat pembayaran" title="Catat pembayaran langganan" tone="green" small={small} icon={<WalletCards className="size-4" strokeWidth={2} />}>
      {(close) => (
        <ActionForm action={recordPayment} onDone={close}>
          {(s) => (
            <>
              {ownerId ? (
                <input type="hidden" name="owner_id" value={ownerId} />
              ) : (
                <SelectField label="Pemilik" name="owner_id" options={(owners ?? []).map((o) => ({ value: o.id, label: o.name }))} error={s.fields?.owner_id} />
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Nominal (Rp)" name="amount" inputMode="numeric" required placeholder="150000" error={s.fields?.amount} />
                <SelectField
                  label="Metode"
                  name="method"
                  options={[
                    { value: "transfer", label: "Transfer bank" },
                    { value: "qris", label: "QRIS" },
                    { value: "cash", label: "Tunai" },
                    { value: "other", label: "Lainnya" },
                  ]}
                />
              </div>
              <DateField label="Tanggal bayar" name="paid_on" defaultValue={todayYmd()} />
              {licenses && licenses.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <SelectField label="Perpanjang lisensi" name="license_id" options={licOptions} error={s.fields?.license_id} />
                  <Field label="Periode" name="periods" placeholder="1" type="number" min={0} max={36} defaultValue={1} error={s.fields?.periods} hint="0 = hanya catat bayar" />
                </div>
              )}
              <TextArea label="Catatan" name="note" placeholder="mis. BCA a.n. Rani, 9 Okt" error={s.fields?.note} />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton tone="green">Simpan</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

export function NewAdminButton() {
  return (
    <DialogAction label="Tambah admin" title="Tambah admin" tone="blue" small icon={<Plus className="size-4" strokeWidth={2} />}>
      {(close) => (
        <ActionForm action={createAdmin} onDone={close}>
          {(s) => (
            <>
              <Field label="Nama" name="name" placeholder="mis. Budi Santoso" required error={s.fields?.name} />
              <Field label="Email" name="email" placeholder="mis. budi@sissi.id" type="email" required error={s.fields?.email} />
              <Field label="Kata sandi" name="password" placeholder="Min. 8 karakter, huruf & angka" required error={s.fields?.password} hint="Min. 8 karakter, huruf & angka." />
              <Actions>
                <Button type="button" onClick={close}>Batal</Button>
                <SubmitButton>Simpan</SubmitButton>
              </Actions>
            </>
          )}
        </ActionForm>
      )}
    </DialogAction>
  );
}

export function ChangePasswordForm({ action = changeAdminPassword }: { action?: (s: ActionState, f: FormData) => Promise<ActionState> }) {
  return (
    <ActionForm action={action}>
      {(s) => (
        <>
          {s.ok && <p className="rounded-lg border border-success/20 bg-success-soft px-3 py-2 text-sm font-medium text-success">{s.message}</p>}
          <Field label="Kata sandi sekarang" name="current_password" placeholder="Kata sandi yang dipakai sekarang" type="password" autoComplete="current-password" required error={s.fields?.current_password} />
          <Field label="Kata sandi baru" name="new_password" placeholder="Min. 8 karakter, huruf & angka" type="password" autoComplete="new-password" required error={s.fields?.new_password} hint="Min. 8 karakter, huruf & angka." />
          <div>
            <SubmitButton>Ganti sandi</SubmitButton>
          </div>
        </>
      )}
    </ActionForm>
  );
}
