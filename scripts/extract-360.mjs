import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join, parse } from "node:path";

const SRC = "C:/Users/leroy/Desktop/Nouveau dossier/_blendit_360_big/gifs";
const OUT = join(process.cwd(), "public", "360");
const SIZE = 900;

const files = readdirSync(SRC).filter((f) => f.endsWith(".gif"));
for (const file of files) {
  const key = parse(file).name.replace(/_/g, "-");
  const dir = join(OUT, key);
  mkdirSync(dir, { recursive: true });

  const meta = await sharp(join(SRC, file), { animated: true }).metadata();
  const pages = meta.pages ?? 1;

  for (let i = 0; i < pages; i++) {
    await sharp(join(SRC, file), { page: i })
      .resize({ width: SIZE, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(join(dir, `f${String(i).padStart(2, "0")}.webp`));
  }
  console.log(`${key}: ${pages} frames`);
}
