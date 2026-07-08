"use client";

/**
 * Instrumentation funnel — événements e-commerce GA4 standard poussés dans
 * window.dataLayer. Aucun script tiers chargé, aucun cookie déposé : le
 * dataLayer est inerte tant qu'un outil (GA4, Matomo Tag Manager…) n'est pas
 * branché, ce qui permet de câbler la mesure sans bannière de consentement.
 */

type FunnelEvent = "view_item" | "add_to_cart" | "begin_checkout" | "purchase";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: FunnelEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, currency: "EUR", ...params });
}
