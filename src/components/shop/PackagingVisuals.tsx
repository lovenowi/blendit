"use client";

import { motion } from "framer-motion";
import { EASE } from "@/components/motion";

/**
 * Visuels packaging vectoriels, calqués sur les packshots officiels BLENDIT :
 * — pré-roll : cône transparent rempli à vue, tube noir mat « BLENDIT » + ligne citron ;
 * — sachet : doypack noir mat, zip, liseré citron, étiquette « POIDS NET ».
 * Les couches de couleur matérialisent la composition (familles de goût).
 */

export interface FillLayer {
  color: string;
  pct: number;
}

const SYNE = "var(--font-syne), sans-serif";

/* ─────────────────────────── PRÉ-ROLL ───────────────────────────
 * Trait pour trait : cône transparent où la fleur se voit sur toute la
 * hauteur, twist de papier, tube noir « BLENDIT », fine ligne citron
 * verticale près de la jonction (horizontale ici, cône debout).
 */
export function PreRollSVG({
  layers,
  grams,
  priceLabel,
  className = "",
}: {
  layers: FillLayer[];
  grams: number;
  priceLabel: string;
  className?: string;
}) {
  // Le cône : de la jonction tube (y=226) au twist (y=30)
  const FILL_TOP = 30;
  const FILL_BOTTOM = 226;
  const fillH = FILL_BOTTOM - FILL_TOP;
  const filled = layers.length > 0;

  let cursor = FILL_BOTTOM;
  const rects = layers.map((l, i) => {
    const h = (l.pct / 100) * fillH;
    cursor -= h;
    return { y: cursor, h, color: l.color, key: i };
  });

  return (
    <svg viewBox="0 0 150 372" className={className} role="img" aria-label="Aperçu de ton pré-roll">
      <defs>
        <linearGradient id="pr-tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2B2B27" />
          <stop offset="0.35" stopColor="#131311" />
          <stop offset="1" stopColor="#040403" />
        </linearGradient>
        <linearGradient id="pr-form" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="0.32" stopColor="rgba(255,255,255,0.02)" />
          <stop offset="0.72" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(14,14,12,0.12)" />
        </linearGradient>
        <clipPath id="pr-cone-clip">
          <path d="M55,228 L36,42 Q35.5,33 42,31 L108,31 Q114.5,33 114,42 L95,228 Z" />
        </clipPath>
      </defs>

      {/* Ombre au sol */}
      <ellipse cx="75" cy="360" rx="42" ry="6.5" fill="rgba(0,0,0,0.45)" />

      {/* Cône rempli — couleur unie bien définie */}
      <g clipPath="url(#pr-cone-clip)">
        {/* Fond du cône vide */}
        <rect x="30" y="26" width="90" height="206" fill="#EFE9DC" />
        {rects.map((r) => (
          <motion.rect
            key={r.key}
            x="30"
            width="90"
            initial={{ y: FILL_BOTTOM, height: 0 }}
            animate={{ y: r.y, height: filled ? r.h : 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: r.key * 0.07 }}
            fill={r.color}
          />
        ))}
        {/* Léger modelé cylindrique, sans texture */}
        <rect x="30" y="26" width="90" height="206" fill="url(#pr-form)" />
      </g>

      {/* Contour net du cône */}
      <path
        d="M55,228 L36,42 Q35.5,33 42,31 L108,31 Q114.5,33 114,42 L95,228 Z"
        fill="none"
        stroke="rgba(14,14,12,0.22)"
        strokeWidth="1"
      />

      {/* Tube noir mat */}
      <path d="M53,228 L97,228 L97,344 Q97,356 75,356 Q53,356 53,344 Z" fill="url(#pr-tube)" />
      {/* Ouverture du tube (méplat bas) */}
      <ellipse cx="75" cy="352" rx="18" ry="3.5" fill="rgba(255,255,255,0.05)" />

      {/* Ligne citron verticale près de la jonction (packshot) */}
      <rect x="53" y="238" width="44" height="4" fill="#C8F045" />

      {/* Marquage vertical, le long du tube — comme sur le packshot */}
      <g transform="rotate(-90 75 296)">
        {/* BLENDIT au centre du tube */}
        <text
          x="75"
          y="296"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily={SYNE}
          fontWeight="800"
          fontSize="15"
          letterSpacing="-0.5"
        >
          <tspan fill="#FFFFFF">BLEND</tspan>
          <tspan fill="#C8F045">IT</tspan>
        </text>
        {/* Nom du blend — ligne parallèle côté cône */}
        <text
          x="75"
          y="284"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily={SYNE}
          fontWeight="700"
          fontSize="6.5"
          fill="#C8F045"
          letterSpacing="0.6"
        >
          PRÉ-ROLL
        </text>
        {/* Grammage · prix — ligne parallèle côté filtre */}
        <text
          x="75"
          y="309"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily={SYNE}
          fontSize="6"
          fill="rgba(255,255,255,0.5)"
          letterSpacing="0.5"
        >
          {grams} g · {priceLabel}
        </text>
      </g>
    </svg>
  );
}

/* ─────────────────────────── SACHET DOYPACK ───────────────────────────
 * Trait pour trait : doypack noir mat, encoches, zip, liseré citron,
 * wordmark centré, étiquette blanche « POIDS NET » remplie au grammage.
 * (La composition s'affiche sous le sachet, dans le composeur.)
 */
export function SachetSVG({
  grams,
  className = "",
}: {
  grams: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 230 306" className={className} role="img" aria-label="Aperçu de ton sachet">
      <defs>
        <linearGradient id="sa-body" x1="0" y1="0" x2="1" y2="0.12">
          <stop offset="0" stopColor="#22221E" />
          <stop offset="0.4" stopColor="#131312" />
          <stop offset="1" stopColor="#0A0A09" />
        </linearGradient>
      </defs>

      {/* Ombre au sol */}
      <ellipse cx="115" cy="297" rx="80" ry="7" fill="rgba(0,0,0,0.45)" />

      {/* Corps du doypack (léger évasement bas, soufflet) */}
      <path
        d="M42,44 Q42,20 62,18 L168,18 Q188,20 188,44 L194,246 Q195,283 157,289 L73,289 Q35,283 36,246 Z"
        fill="url(#sa-body)"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="1"
      />

      {/* Froissures du kraft mat */}
      <g stroke="rgba(255,255,255,0.045)" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M60,70 Q100,90 84,150" />
        <path d="M160,90 Q130,130 150,190" />
        <path d="M80,200 Q115,215 148,236" />
      </g>
      <g stroke="rgba(0,0,0,0.28)" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M70,120 Q95,132 88,175" />
        <path d="M150,140 Q135,170 145,205" />
      </g>
      {/* Pli du soufflet gauche/droit */}
      <path d="M52,40 Q46,150 50,278" stroke="rgba(0,0,0,0.35)" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M178,40 Q184,150 180,278" stroke="rgba(0,0,0,0.35)" strokeWidth="7" fill="none" strokeLinecap="round" />

      {/* Encoches de déchirure */}
      <circle cx="42" cy="60" r="2.4" fill="#F5F0E8" />
      <circle cx="188" cy="60" r="2.4" fill="#F5F0E8" />

      {/* Soudure haute + zip */}
      <rect x="50" y="34" width="130" height="1.4" fill="rgba(255,255,255,0.08)" />
      <rect x="50" y="44" width="130" height="3.6" rx="1.8" fill="#2E2E29" />
      <rect x="50" y="48.6" width="130" height="1.1" fill="rgba(255,255,255,0.12)" />

      {/* Liseré citron */}
      <rect x="46" y="58" width="138" height="4" rx="2" fill="#C8F045" />

      {/* Wordmark */}
      <text
        x="115"
        y="140"
        textAnchor="middle"
        fontFamily={SYNE}
        fontWeight="800"
        fontSize="30"
        letterSpacing="-1.1"
      >
        <tspan fill="#FFFFFF">BLEND</tspan>
        <tspan fill="#C8F045">IT</tspan>
      </text>
      {/* Type de produit */}
      <text
        x="115"
        y="162"
        textAnchor="middle"
        fontFamily={SYNE}
        fontWeight="700"
        fontSize="8.5"
        fill="#C8F045"
        letterSpacing="1.2"
      >
        BLEND PERSO
      </text>

      {/* Étiquette POIDS NET */}
      <rect x="50" y="240" width="80" height="30" rx="2.5" fill="#F5F0E8" />
      <text x="57" y="251" fontSize="6" fill="rgba(14,14,12,0.65)" letterSpacing="0.7" fontWeight="700">
        POIDS NET
      </text>
      <text x="57" y="264" fontFamily={SYNE} fontWeight="800" fontSize="10.5" fill="#0E0E0C">
        {grams} g
      </text>
      <rect x="57" y="266.5" width="66" height="0.9" fill="rgba(14,14,12,0.5)" />

      <text x="180" y="264" textAnchor="end" fontSize="5.2" fill="rgba(255,255,255,0.3)" letterSpacing="0.5">
        THC ≤ 0,3% · AB BIO 🇫🇷
      </text>
    </svg>
  );
}
