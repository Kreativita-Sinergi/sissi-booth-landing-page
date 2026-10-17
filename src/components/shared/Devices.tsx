import Image from "next/image";
import { cn } from "./cn";

/** Laptop berisi cuplikan layar aplikasi (landscape 16:10). */
export function LaptopMockup({ src, alt, preload = false, className }: { src: string; alt: string; preload?: boolean; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="rounded-2xl bg-charcoal p-2 shadow-lift md:p-2.5">
        <Image src={src} alt={alt} width={1440} height={900} preload={preload} sizes="(min-width: 768px) 560px, 90vw" className="h-auto w-full rounded-lg" />
      </div>
      <div className="mx-[-5%] h-3 rounded-b-2xl bg-gradient-to-b from-[#c9ccd2] to-[#9aa0a8] md:h-4" />
    </div>
  );
}

/** Kiosk berdiri berisi layar portrait (9:16). */
export function KioskMockup({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="w-full rounded-2xl bg-charcoal p-1.5 shadow-lift">
        <Image src={src} alt={alt} width={1080} height={1920} sizes="200px" className="h-auto w-full rounded-xl" />
      </div>
      <div className="h-8 w-3 bg-[#9aa0a8]" />
      <div className="h-2.5 w-24 rounded-full bg-[#9aa0a8]" />
    </div>
  );
}

/** Cuplikan layar berbingkai tipis. */
export function ScreenShot({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={900}
      sizes="(min-width: 768px) 360px, 90vw"
      className={cn("h-auto w-full rounded-xl border border-edge shadow-soft", className)}
    />
  );
}
