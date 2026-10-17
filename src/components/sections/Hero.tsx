import Image from "next/image";
import { hero } from "@/constants/content";
import { showcaseTemplates } from "@/constants/showcase";
import { Button } from "../shared/Button";
import { Chip } from "../shared/Chip";
import { Container } from "../shared/Container";
import { KioskMockup, LaptopMockup } from "../shared/Devices";
import { Highlight } from "../shared/Stickers";

/** Pembuka: laptop & kiosk menampilkan dua tema berbeda + satu hasil cetak dari katalog template. */
export function Hero() {
  const print = showcaseTemplates.find((t) => t.name === hero.printName) ?? showcaseTemplates[0];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-soft/70 via-white to-white">
      <Container className="relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col items-start gap-6">
          <Chip accent="orange">{hero.kicker}</Chip>
          <h1 className="text-[clamp(40px,5.6vw,68px)] font-extrabold leading-[1.05] tracking-tight">
            {hero.title} <Highlight>{hero.highlight}</Highlight>
          </h1>
          <p className="max-w-[560px] text-lg leading-relaxed text-subtle md:text-xl">{hero.body}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={hero.primary.href} size="lg" arrow>
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} size="lg" variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-subtle">
            {hero.badges.map((b) => (
              <li key={b.label} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                {b.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[660px] pb-10">
          <LaptopMockup src={`/showcase/tema/${hero.laptopTheme}.webp`} alt="Tema Kawaii Pink di layar tunggu Sissi Booth" preload className="w-[86%]" />
          <KioskMockup src={`/showcase/tema/${hero.kioskTheme}-p.webp`} alt="Tema Navy & Emas di kiosk tegak" className="absolute bottom-0 right-0 w-[27%]" />
          <Image
            src={`/showcase/template/${print.id}.webp`}
            alt=""
            width={520}
            height={1560}
            sizes="90px"
            className="absolute -left-3 top-[40%] hidden w-[13%] -rotate-6 rounded-sm shadow-lift sm:block"
          />
          <span className="absolute -top-3 right-[6%] rounded-full border border-edge bg-white px-4 py-2 text-sm font-semibold shadow-lift">
            <span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-booth-green align-middle" />
            {hero.sticker}
          </span>
          <span className="absolute bottom-0 left-[20%] rounded-full border border-edge bg-white px-4 py-2 text-sm font-semibold shadow-lift">{hero.pill}</span>
        </div>
      </Container>
    </section>
  );
}
