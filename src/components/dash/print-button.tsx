"use client";

import { Printer } from "lucide-react";
import { Button } from "./client";

/** Tombol cetak halaman (dialog cetak browser; tampilan cetak diatur kelas `print:`). */
export function PrintButton({ label }: { label: string }) {
  return (
    <Button tone="blue" small onClick={() => window.print()}>
      <Printer className="size-4" strokeWidth={2} /> {label}
    </Button>
  );
}
