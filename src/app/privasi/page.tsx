import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/shared/Container";
import { privacy, site } from "@/constants/content";

export const metadata: Metadata = {
  title: privacy.meta.title,
  description: privacy.meta.description,
  alternates: { canonical: "/privasi" },
  openGraph: { url: "/privasi", title: privacy.meta.title, description: privacy.meta.description },
  twitter: { title: privacy.meta.title, description: privacy.meta.description },
};

/** Kebijakan privasi: teks di `privacy` (content.ts). */
export default function Privasi() {
  return (
    <>
      <Navbar />
      <main className="py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{privacy.title}</h1>
          <p className="mt-3 text-sm text-subtle">{privacy.updated}</p>
          <p className="mt-6 text-lg leading-relaxed">{privacy.intro}</p>
          {privacy.sections.map((s) => (
            <section key={s.title} className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
              <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 leading-relaxed text-ink/85 marker:text-brand">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}
          <section className="mt-10 rounded-2xl border border-edge bg-canvas p-6">
            <h2 className="text-xl font-bold tracking-tight">{privacy.contactTitle}</h2>
            <p className="mt-2 leading-relaxed">
              {privacy.contactBody}{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand underline-offset-4 hover:underline">
                {site.email}
              </a>{" "}
              ·{" "}
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">
                WhatsApp {site.phone}
              </a>
            </p>
          </section>
          <p className="mt-8 text-sm text-subtle">{privacy.changes}</p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
