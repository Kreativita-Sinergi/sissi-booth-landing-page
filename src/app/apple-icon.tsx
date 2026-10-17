import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Ikon layar utama iOS: favicon resmi Sissi (public/brand/sissi-favicon.svg); iOS membulatkan sudutnya sendiri. */
async function render() {
  "use cache"; // render sekali saat build (cacheComponents)
  const svg = await readFile(join(process.cwd(), "public/brand/sissi-favicon.svg"));
  const src = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  const res = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff" }}>
        { }
        <img src={src} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
  return new Uint8Array(await res.arrayBuffer());
}

export default async function AppleIcon() {
  return new Response(await render(), { headers: { "Content-Type": contentType } });
}
