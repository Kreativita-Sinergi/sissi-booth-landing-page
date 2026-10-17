"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { nav, navCta, site } from "@/constants/content";
import { Button } from "../shared/Button";
import { Container } from "../shared/Container";
import { Logo } from "../shared/Logo";

/** Navigasi atas (lengket, putih transparan); menu lipat di mobile. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-white/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href="/" aria-label={site.name}>
          <Logo />
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-subtle transition-colors hover:text-fg">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button href={navCta.href}>{navCta.label}</Button>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-lg border border-edge bg-white lg:hidden"
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </Container>
      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="border-t border-edge bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-medium hover:bg-canvas">
                {n.label}
              </a>
            ))}
            <Button href={navCta.href} className="mt-2">
              {navCta.label}
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
