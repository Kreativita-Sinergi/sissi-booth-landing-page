// Buat varian WebP untuk semua gambar raster di public/ → public/_img/ (susunan folder sama).
// Nama berkas keluaran harus cocok dengan src/lib/image-loader.ts.
// Menggantikan Image Optimization Vercel (kuota terbatas). Jalan otomatis lewat predev & prebuild.
// Varian yang masih baru dilewati; ubah QUALITY → hapus public/_img agar dibuat ulang.
import { mkdir, readFile, readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const QUALITY = 75;
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "public");
const outDir = path.join(root, "public/_img");

const { imageSizes, deviceSizes } = JSON.parse(
  await readFile(path.join(root, "src/lib/image-widths.json"), "utf8"),
);
const widths = [...imageSizes, ...deviceSizes];

const mtime = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

await mkdir(outDir, { recursive: true });
const sources = (await readdir(srcDir, { recursive: true })).filter(
  (f) => !f.startsWith("_img") && /\.(jpe?g|png|webp|avif)$/i.test(f),
);
const expected = new Set();
let made = 0;

for (const rel of sources) {
  const input = path.join(srcDir, rel);
  const inputTime = await mtime(input);
  await mkdir(path.dirname(path.join(outDir, rel)), { recursive: true });

  await Promise.all(
    widths.map(async (width) => {
      const name = `${rel}-${width}.webp`;
      const output = path.join(outDir, name);
      expected.add(name);
      if ((await mtime(output)) > inputTime) return;
      // Tulis ke berkas sementara dulu supaya proses yang terputus tidak meninggalkan varian rusak.
      const tmp = `${output}.tmp`;
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(tmp);
      await rename(tmp, output);
      made++;
    }),
  );
}

// Buang varian yang gambar asalnya atau lebarnya sudah tidak dipakai.
for (const f of await readdir(outDir, { recursive: true })) {
  if (/\.(webp|jpg|tmp)$/.test(f) && !expected.has(f)) await rm(path.join(outDir, f));
}

console.log(`Gambar: ${sources.length} sumber, ${made} varian dibuat, ${expected.size - made} dilewati.`);
