"use client";

import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { Preloader } from "@/components/Preloader";
import { AgeGate } from "@/components/AgeGate";
import { MiniCart } from "@/components/MiniCart";

/**
 * Chrome du site (header, footer, age-gate, curseur, mini-panier…) —
 * désactivé sur le back-office /admin qui a sa propre navigation.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <main id="contenu">{children}</main>;
  }

  return (
    <SmoothScroll>
      <Preloader />
      <AgeGate />
      <Cursor />
      <Header />
      <MiniCart />
      <main id="contenu">{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
