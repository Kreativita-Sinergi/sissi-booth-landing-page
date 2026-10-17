import { ways } from "@/constants/content";
import { Button } from "../shared/Button";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

/** Tiga cara punya tampilan sendiri: katalog, bikin sendiri, request custom. */
export function Ways() {
  return (
    <Section id="custom" kicker={ways.kicker} title={ways.title}>
      <ul className="grid gap-6 md:grid-cols-3">
        {ways.items.map((w) => {
          return (
            <StickerBox as="li" key={w.title} className="flex flex-col gap-3 p-7">
              <h3 className="text-xl font-bold">{w.title}</h3>
              <p className="leading-relaxed text-subtle">{w.body}</p>
              {w.cta && (
                <div className="mt-auto pt-2">
                  <Button href={w.cta.href} arrow>
                    {w.cta.label}
                  </Button>
                </div>
              )}
            </StickerBox>
          );
        })}
      </ul>
    </Section>
  );
}
