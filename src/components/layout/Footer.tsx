import { ArrowUp } from "lucide-react";
import { footer, site } from "@/constants/content";
import { Container } from "../shared/Container";
import { Logo } from "../shared/Logo";

/** Footer bergaya sissi.id: logo + deskripsi, kolom tautan, kontak, lalu baris hak cipta. */
export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1.2fr] md:gap-8">
        <div className="flex flex-col gap-4">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-white/60">{footer.description}</p>
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold">{c.title}</p>
            {c.links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        ))}
        <div className="flex flex-col gap-3 text-sm">
          <p className="font-semibold">{footer.contactTitle}</p>
          <a href={`mailto:${site.email}`} className="break-all text-white/60 hover:text-white">{site.email}</a>
          <a href={site.whatsapp} className="text-white/60 hover:text-white">{site.phone}</a>
          <p className="text-white/60">{footer.city}</p>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {footer.year} {footer.company}. {footer.rights}
        </p>
        <a href="#" className="inline-flex items-center gap-1.5 hover:text-white">
          {footer.backToTop}
          <ArrowUp aria-hidden className="size-3.5" />
        </a>
      </Container>
    </footer>
  );
}
