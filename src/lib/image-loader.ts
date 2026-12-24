"use client";

/** /products/a.jpg + 640 → /_img/products/a.jpg-640.webp (dibuat scripts/images.mjs). SVG dipakai apa adanya. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.endsWith(".svg") ? src : `/_img${src}-${width}.webp`;
}
