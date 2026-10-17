import { readFile } from "node:fs/promises";
import { join } from "node:path";

export { brand } from "./brand";

const root = process.cwd();

/** Font untuk ImageResponse (Plus Jakarta Sans statis, OFL, di src/assets/fonts). */
export async function ogFonts() {
  const [regular, bold] = await Promise.all([
    readFile(join(root, "src/assets/fonts/PlusJakartaSans-500.ttf")),
    readFile(join(root, "src/assets/fonts/PlusJakartaSans-800.ttf")),
  ]);
  return [
    { name: "Jakarta", data: regular, weight: 500 as const, style: "normal" as const },
    { name: "Jakarta", data: bold, weight: 800 as const, style: "normal" as const },
  ];
}

/** Gambar di /public sebagai data URL (untuk <img> di ImageResponse). */
export async function publicImage(path: string) {
  const data = await readFile(join(root, "public", path));
  const mime = path.endsWith(".svg") ? "image/svg+xml" : "image/png";
  return `data:${mime};base64,${data.toString("base64")}`;
}

