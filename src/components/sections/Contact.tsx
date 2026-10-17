import { Mail, MessageCircle } from "lucide-react";
import { contact, site } from "@/constants/content";
import { Button } from "../shared/Button";
import { Container } from "../shared/Container";

export function Contact() {
  return (
    <section id="kontak" className="scroll-mt-20 bg-white py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-12 text-white md:px-14 md:py-16">
          <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative flex max-w-2xl flex-col items-start gap-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              {contact.title} <span className="text-brand">{contact.highlight}</span>
            </h2>
            <p className="text-lg text-white/75">{contact.body}</p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href={site.whatsapp} external variant="success" size="lg">
                <MessageCircle aria-hidden className="size-5 shrink-0" strokeWidth={2} />
                {contact.whatsapp}
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary" size="lg">
                <Mail aria-hidden className="size-5 shrink-0" strokeWidth={2} />
                {contact.email}
              </Button>
            </div>
            <p className="flex flex-col gap-1 text-sm text-white/60 sm:flex-row sm:gap-8">
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              <a href={site.whatsapp} className="hover:text-white">{site.phone}</a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
