"use client";

import { useState } from "react";
import { Check, Sliders, Wand2 } from "lucide-react";
import type { ActionState } from "@/lib/dash/action-state";
import type { UploadAssetResult } from "@/lib/dash/template-actions";
import type { DesignResult } from "@/lib/dash/theme-actions";
import type { TemplateCategory, Theme } from "@/lib/dash/types";
import { LinkButton } from "./ui";
import { ThemeEasyEditor, type AdvancedSeed } from "./theme-easy-editor";
import { ThemeEditor } from "./theme-editor";

type Props = {
  theme: Theme | null;
  role: "admin" | "owner";
  categories: TemplateCategory[];
  backHref: string;
  save: (id: string, payload: string) => Promise<ActionState>;
  create: (payload: string) => Promise<DesignResult>;
  uploadAsset: (f: FormData) => Promise<UploadAssetResult>;
};

/**
 * Memilih editor tema: tema tersimpan → mode mudah bila `easy` terisi, selain itu mode lanjutan. Tema baru → pilih mode
 * dulu (mudah disarankan). Pindah ke mode lanjutan tidak bisa dibalik.
 */
export function ThemeDesigner(p: Props) {
  const [mode, setMode] = useState<null | "easy" | "advanced">(p.theme ? (p.theme.easy ? "easy" : "advanced") : null);
  const [seed, setSeed] = useState<AdvancedSeed | undefined>();
  if (mode === "easy")
    return (
      <ThemeEasyEditor
        {...p}
        onAdvanced={(s) => {
          setSeed(s);
          setMode("advanced");
        }}
      />
    );
  if (mode === "advanced") return <ThemeEditor key={seed ? "seed" : "kosong"} {...p} seed={seed} />;
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-6">
      <div>
        <h1 className="text-xl font-semibold">Tema baru</h1>
        <p className="mt-1 text-sm text-subtle">Pilih cara membuat Layar tunggu booth.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ModeCard
          recommended
          icon={<Wand2 className="size-5" strokeWidth={2} />}
          title="Mode mudah"
          text="Isi formulir: susunan, latar, tulisan, logo, warna, bentuk tombol. Pratinjau langsung, landscape & portrait otomatis rapi."
          points={["Cepat — cukup beberapa menit", "Selalu siap dipakai booth", "Bisa pindah ke mode lanjutan nanti"]}
          onClick={() => setMode("easy")}
        />
        <ModeCard
          icon={<Sliders className="size-5" strokeWidth={2} />}
          title="Mode lanjutan"
          text="Kanvas kosong seperti Canva: semua benda bebas digeser, diubah ukuran, diputar, dan diatur satu per satu."
          points={["Bebas penuh", "Landscape & portrait diatur sendiri", "Untuk yang sudah terbiasa desain"]}
          onClick={() => setMode("advanced")}
        />
      </div>
      <div>
        <LinkButton href={p.backHref} small>
          Batal
        </LinkButton>
      </div>
    </div>
  );
}

function ModeCard({ icon, title, text, points, onClick, recommended }: { icon: React.ReactNode; title: string; text: string; points: string[]; onClick: () => void; recommended?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={`flex flex-col gap-3 rounded-xl border bg-surface p-5 text-left shadow-card transition-colors hover:border-primary ${recommended ? "border-primary/40 ring-2 ring-primary/15" : "border-edge"}`}>
      <span className="flex items-center justify-between gap-2">
        <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">{icon}</span>
        {recommended && <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-white">Disarankan</span>}
      </span>
      <span className="text-base font-semibold">{title}</span>
      <span className="text-sm text-subtle">{text}</span>
      <ul className="flex flex-col gap-1 text-sm">
        {points.map((x) => (
          <li key={x} className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-success" strokeWidth={2.5} />
            {x}
          </li>
        ))}
      </ul>
    </button>
  );
}
