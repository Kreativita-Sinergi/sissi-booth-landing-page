import { ImageResponse } from "next/og";
import { hero, og } from "@/constants/content";
import { brand, ogFonts, publicImage } from "@/lib/og";

export const alt = og.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Pratinjau tautan (WhatsApp, Instagram, Google) 1200×630: logo, judul, poin, dan tema asli di laptop. */
async function render() {
  "use cache"; // render sekali saat build (cacheComponents)
  const [logo, screen] = await Promise.all([publicImage("/og/sissi-logo.png"), publicImage("/og/tema.png")]);
  const res = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: brand.white, fontFamily: "Jakarta", color: brand.fg }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 0 64px 72px", width: 620, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={logo} width={124} height={40} alt="" />
            <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: brand.subtle }}>Booth</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 64, fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            <div style={{ display: "flex" }}>{hero.title}</div>
            <div style={{ display: "flex", color: brand.orange }}>{hero.highlight}</div>
          </div>
          <div style={{ display: "flex", marginTop: "auto", gap: 12, alignItems: "flex-start" }}>
            {og.chips.map((c) => (
              <div key={c} style={{ display: "flex", background: brand.orangeSoft, color: "#a8470f", borderRadius: 999, padding: "8px 18px", fontSize: 20, fontWeight: 500 }}>
                {c}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", paddingRight: 56 }}>
          <div style={{ display: "flex", padding: 10, background: brand.charcoal, borderRadius: 20, boxShadow: "0 24px 48px -12px rgba(16,24,40,0.25)" }}>
            <img src={screen} width={480} height={300} alt="" style={{ borderRadius: 10 }} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
  return new Uint8Array(await res.arrayBuffer());
}

export default async function OpengraphImage() {
  return new Response(await render(), { headers: { "Content-Type": contentType } });
}
