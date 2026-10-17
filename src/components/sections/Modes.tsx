import { modes } from "@/constants/content";
import { accentBg, accentText } from "../shared/accent";
import { cn } from "../shared/cn";
import { CheckMark } from "../shared/Marks";
import { Section } from "../shared/Section";
import { StickerBox } from "../shared/StickerBox";

export function Modes() {
  return (
    <Section tone="paper" kicker={modes.kicker} title={modes.title}>
      <div className="grid gap-6 md:grid-cols-2">
        {modes.items.map((m) => (
          <StickerBox as="article" key={m.title} className="flex flex-col gap-5 p-7 md:p-8">
            <span className={cn("self-start rounded-full px-3 py-1 text-xs font-bold tracking-wider", accentBg[m.accent], accentText[m.accent])}>{m.title}</span>
            <p className="text-xl font-bold md:text-2xl">{m.subtitle}</p>
            <ul className="flex flex-col gap-3">
              {m.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-subtle">
                  <CheckMark />
                  {p}
                </li>
              ))}
            </ul>
          </StickerBox>
        ))}
      </div>
    </Section>
  );
}
