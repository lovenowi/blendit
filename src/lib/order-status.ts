import type { OrderStatus } from "@/lib/orders";

export const STATUS_LABEL: Record<OrderStatus, string> = {
  en_attente: "En attente de paiement",
  payee: "Payée",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
};

export const STATUS_SHORT: Record<OrderStatus, string> = {
  en_attente: "En attente",
  payee: "Payée",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
};

/** Classes Tailwind pour le badge de statut. */
export const STATUS_BADGE: Record<OrderStatus, string> = {
  en_attente: "bg-amber-500/15 text-amber-300",
  payee: "bg-lime/15 text-lime",
  expediee: "bg-sky-500/15 text-sky-300",
  livree: "bg-emerald-500/15 text-emerald-300",
  annulee: "bg-red-500/15 text-red-300",
};

export const STATUS_ORDER: OrderStatus[] = ["en_attente", "payee", "expediee", "livree", "annulee"];
