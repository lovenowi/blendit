import type { Metadata, Viewport } from "next";
import { Syne, DM_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SiteChrome } from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/utils";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BLENDIT — Le premier bar à CBD où tu composes ton blend",
    template: "%s · BLENDIT",
  },
  description:
    "Fleurs CBD sélectionnées au goût : compose ton blend sur mesure, jusqu'à 9 fleurs bio de Rhône-Alpes. Pré-roll roulé main ou sachet au gramme, livré partout en France.",
  keywords: [
    "CBD",
    "fleurs CBD",
    "CBG",
    "CBN",
    "blend CBD",
    "CBD en ligne",
    "CBD bio",
    "boutique CBD",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "BLENDIT",
    title: "BLENDIT — Le premier bar à CBD où tu composes ton blend",
    description:
      "Fleurs CBD, CBG et nouvelles molécules sélectionnées au goût. Origine affichée, fournisseurs nommés, indoor bio Rhône-Alpes.",
    images: [{ url: "/products/lemon-haze-2.webp", width: 1200, height: 900, alt: "BLENDIT" }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0E0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmMono.variable}`} data-scroll-behavior="smooth">
      <body>
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
