// Converts the raw portfolio photos into web-sized WebP files in public/images.
// Usage: node scripts/optimize-images.mjs
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "Portfolio_Tania";
const OUT = "public/images";
const MAX = 2000;

const folders = {
  "DF 1 - Stool": "stool",
  "DF 2 - Food Stall": "food-stall",
  "DF 3 - Akarsa Chair": "akarsa-chair",
  "DF 3 - Akarsa Chair/Office Chair": "akarsa-chair/office",
  "DF 4 - Orlo Chair": "orlo-chair",
};

const slugify = (name) =>
  name
    .replace(path.extname(name), "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

for (const [folder, slug] of Object.entries(folders)) {
  const dir = path.join(SRC, folder);
  const outDir = path.join(OUT, slug);
  await mkdir(outDir, { recursive: true });

  for (const file of await readdir(dir)) {
    const input = path.join(dir, file);
    if (!(await stat(input)).isFile() || !/\.(png|jpe?g)$/i.test(file)) continue;

    const output = path.join(outDir, `${slugify(file)}.webp`);
    const info = await sharp(input)
      .rotate() // respect EXIF orientation from camera JPGs
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(output);
    console.log(`${output}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
  }
}
