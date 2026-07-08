import sharp from "sharp";
import { join } from "node:path";

/**
 * Rend l'image générique de la Box BLENDIT (fidèle au packshot fourni :
 * box noire, arête citron, wordmark blanc+citron, B embossé, fond blanc studio).
 * À remplacer par le PNG officiel dès qu'il est disponible sur disque.
 */
const svg = `
<svg width="1460" height="1100" viewBox="0 0 1460 1100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#F4F4F2"/>
    </linearGradient>
    <linearGradient id="top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#242422"/>
      <stop offset="1" stop-color="#161614"/>
    </linearGradient>
    <linearGradient id="front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#151513"/>
      <stop offset="0.75" stop-color="#0E0E0C"/>
      <stop offset="1" stop-color="#0A0A09"/>
    </linearGradient>
    <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="rgba(0,0,0,0.34)"/>
      <stop offset="0.7" stop-color="rgba(0,0,0,0.12)"/>
      <stop offset="1" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
  </defs>

  <rect width="1460" height="1100" fill="url(#bg)"/>
  <ellipse cx="730" cy="905" rx="560" ry="60" fill="url(#shadow)"/>

  <!-- Face supérieure -->
  <polygon points="255,255 1205,255 1300,385 160,385" fill="url(#top)"/>
  <!-- B embossé -->
  <text x="730" y="345" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900"
        font-size="86" fill="#0D0D0B" opacity="0.85">B</text>
  <text x="728" y="343" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900"
        font-size="86" fill="#2A2A27" opacity="0.9">B</text>

  <!-- Arête citron -->
  <rect x="160" y="385" width="1140" height="10" fill="#C8F045"/>

  <!-- Face avant -->
  <rect x="160" y="395" width="1140" height="505" fill="url(#front)"/>
  <!-- ombrages latéraux doux -->
  <rect x="160" y="395" width="60" height="505" fill="rgba(255,255,255,0.03)"/>
  <rect x="1240" y="395" width="60" height="505" fill="rgba(0,0,0,0.30)"/>

  <!-- Wordmark -->
  <text x="730" y="700" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900"
        font-size="150" letter-spacing="-4"><tspan fill="#FFFFFF">BLEND</tspan><tspan fill="#C8F045">IT</tspan></text>
</svg>`;

const out = join(process.cwd(), "public", "products", "packaging-box.webp");
const info = await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(out);
console.log("packaging-box.webp :", info.width + "x" + info.height, Math.round(info.size / 1024) + " KB");
