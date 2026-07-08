import sharp from "sharp";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Génère src/lib/blur-data.ts : un placeholder flou base64 (12px) par visuel,
 * pour next/image placeholder="blur" — zéro flash blanc au chargement.
 */
const PUB = join(process.cwd(), "public");
const entries = [];

// Posters 360 (f00 de chaque variété)
const dir360 = join(PUB, "360");
for (const key of readdirSync(dir360)) {
  if (!statSync(join(dir360, key)).isDirectory()) continue;
  entries.push([`/360/${key}/f00.webp`, join(dir360, key, "f00.webp")]);
}

// Photos produits statiques
const dirProducts = join(PUB, "products");
for (const f of readdirSync(dirProducts)) {
  if (!f.endsWith(".webp")) continue;
  entries.push([`/products/${f}`, join(dirProducts, f)]);
}

const map = {};
for (const [url, file] of entries) {
  const buf = await sharp(file).resize(12).webp({ quality: 40 }).toBuffer();
  map[url] = `data:image/webp;base64,${buf.toString("base64")}`;
}

const out = `/** Généré par scripts/generate-blur.mjs — ne pas éditer à la main. */
export const BLUR: Record<string, string> = ${JSON.stringify(map, null, 2)};

export function blurFor(src: string): string | undefined {
  return BLUR[src];
}
`;
writeFileSync(join(process.cwd(), "src", "lib", "blur-data.ts"), out);
console.log(`${entries.length} placeholders générés`);
