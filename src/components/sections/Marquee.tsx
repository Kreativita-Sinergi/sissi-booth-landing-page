import { marquee } from "@/constants/content";

/** Pita poin unggulan berjalan pelan (berhenti bila pengguna memilih gerakan dikurangi). */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden border-y border-edge bg-white py-4" aria-label={marquee.join(", ")}>
      <div aria-hidden className="flex w-max animate-marquee gap-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-10">
            {items.map((t, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-10 text-base font-semibold text-subtle md:text-lg">
                {t}
                <span className="size-1.5 rounded-full bg-brand" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
