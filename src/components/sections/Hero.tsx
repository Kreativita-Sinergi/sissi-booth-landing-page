import Image from "next/image";
import { hero } from "@/constants/content";
import { showcaseTemplates } from "@/constants/showcase";
import { Button } from "../shared/Button";
import { Chip } from "../shared/Chip";
import { Container } from "../shared/Container";
import { KioskMockup, LaptopMockup } from "../shared/Devices";
import { BurstSticker, Highlight, PillSticker, StarSticker } from "../shared/Stickers";

/** Pembuka: laptop & kiosk menampilkan dua tema berbeda + dua hasil cetak dari katalog template. */
export function Hero() {
  const print = showcaseTemplates.find((t) => t.name === hero.printName) ?? showcaseTemplates[0];
  return (
    <section className="relative overflow-hidden bg-paper">
      <div aria-hidden className="absolute -top-32 right-[-120px] size-[480px] rounded-full border-4 border-ink/10" />
      <Container className="relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col items-start gap-7">
          <Chip accent="yellow">{hero.kicker}</Chip>
          <h1 className="font-display text-[clamp(44px,6.4vw,84px)] leading-[0.95]">
            {hero.title}
            <br />
            <Highlight className="mt-3">{hero.highlight}</Highlight>
          </h1>
          <p className="max-w-[560px] text-lg font-bold leading-relaxed md:text-[21px]">{hero.body}</p>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button href={hero.primary.href} size="lg" arrow>
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} size="lg" variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>
          <ul className="flex flex-wrap gap-3">
            {hero.badges.map((b) => (
              <li key={b.label}>
                <Chip dot={b.dot} className="normal-case">
                  {b.label}
                </Chip>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[660px] pb-12">
          <LaptopMockup src={`/showcase/tema/${hero.laptopTheme}.webp`} alt="Tema Kawaii Pink di layar tunggu Sissi Booth" preload className="w-[86%]" />
          <KioskMockup src={`/showcase/tema/${hero.kioskTheme}-p.webp`} alt="Tema Navy & Emas di kiosk tegak" className="absolute bottom-0 right-0 w-[27%]" />
          <Image
            src={`/showcase/template/${print.id}.webp`}
            alt=""
            width={520}
            height={1560}
            sizes="90px"
            className="absolute -left-2 top-[42%] hidden w-[13%] -rotate-[8deg] rounded-sm border-[3px] border-ink shadow-hard sm:block"
          />
          <BurstSticker accent="pink" rotate={12} className="absolute -top-8 right-[10%] size-28 md:size-36">
            {hero.sticker}
          </BurstSticker>
          <StarSticker accent="yellow" className="absolute -left-4 top-[8%] size-14 md:size-16" />
          <PillSticker rotate={-5} className="absolute bottom-1 left-[22%]">
            {hero.pill}
          </PillSticker>
        </div>
      </Container>
    </section>
  );
}
