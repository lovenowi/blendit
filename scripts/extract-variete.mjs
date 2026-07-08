import sharp from "sharp";
import { readdirSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = "C:/Users/leroy/Desktop/Nouveau dossier/_blendit_photos/jungle_grower_images_par_variete";
const OUT = join(process.cwd(), "public", "360");
// 800px q75 : ~40 Ko/frame — assez net pour un conteneur ~650px, deux fois plus léger
const SIZE = 800;

const dirs = readdirSync(SRC).filter((d) => statSync(join(SRC, d)).isDirectory());
for (const dir of dirs) {
  const key = dir.replace(/_/g, "-");
  const outDir = join(OUT, key);
  mkdirSync(outDir, { recursive: true });

  const frames = readdirSync(join(SRC, dir))
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  for (let i = 0; i < frames.length; i++) {
    await sharp(join(SRC, dir, frames[i]))
      .resize({ width: SIZE, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(join(outDir, `f${String(i).padStart(2, "0")}.webp`));
  }
  console.log(`${key}: ${frames.length} frames`);
}
