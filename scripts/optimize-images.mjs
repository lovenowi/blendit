import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join, parse } from "node:path";

const SRC = "C:/Users/leroy/Desktop/Nouveau dossier/_blendit_images";
const OUT = join(process.cwd(), "public", "products");
mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC);
for (const f of files) {
  const name = parse(f).name;
  const img = sharp(join(SRC, f)).rotate();
  const meta = await img.metadata();
  const width = Math.min(meta.width ?? 1400, 1400);
  await img
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(join(OUT, `${name}.webp`));
  console.log(`${f} -> ${name}.webp (${width}px)`);
}
