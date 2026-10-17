import { footer, nav, site } from "@/constants/content";
import { Container } from "../shared/Container";
import { Logo } from "../shared/Logo";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <Logo light />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-white/75 hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-white/60 md:flex-row md:justify-between">
        <p>
          © {footer.year} {site.company} · {footer.tagline}
        </p>
        <p>
          <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a> ·{" "}
          <a href={site.whatsapp} className="hover:text-white">{site.phone}</a>
        </p>
      </Container>
    </footer>
  );
}
