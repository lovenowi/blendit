import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Base de commandes persistante (fichier JSON local).
 * Suffisant pour un déploiement single-node ; en production multi-instance,
 * remplacer la couche `read`/`write` par une vraie base (Postgres, etc.) —
 * l'API publique (createOrder, listOrders, stats…) reste identique.
 */

export type OrderStatus = "en_attente" | "payee" | "expediee" | "livree" | "annulee";

export interface OrderItem {
  key: string;
  label: string;
  quantity: number;
  unitPrice: number;
}

export interface Customer {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  zip?: string;
  city?: string;
  country?: string;
}

export interface Order {
  id: string;
  number: string;
  createdAt: string; // ISO
  paidAt?: string;
  shippedAt?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promo?: string | null;
  delivery: "relais" | "domicile";
  customer: Customer;
  stripeSessionId?: string;
  trackingCarrier?: string;
  trackingNumber?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "orders.json");

async function readAll(): Promise<Order[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

// Écritures sérialisées pour éviter les collisions read-modify-write.
let writeChain: Promise<unknown> = Promise.resolve();
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => {});
  return next;
}

async function writeAll(orders: Order[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(orders, null, 2), "utf8");
}

function rid(): string {
  return "ord_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export async function createOrder(
  input: Omit<Order, "id" | "createdAt" | "status"> & { status?: OrderStatus }
): Promise<Order> {
  return serialize(async () => {
    const orders = await readAll();
    const order: Order = {
      id: rid(),
      createdAt: new Date().toISOString(),
      status: input.status ?? "en_attente",
      ...input,
    };
    orders.unshift(order);
    await writeAll(orders);
    return order;
  });
}

export async function getOrder(id: string): Promise<Order | null> {
  const orders = await readAll();
  return orders.find((o) => o.id === id) ?? null;
}

export async function getOrderBySession(sessionId: string): Promise<Order | null> {
  const orders = await readAll();
  return orders.find((o) => o.stripeSessionId === sessionId) ?? null;
}

export async function listOrders(): Promise<Order[]> {
  return readAll();
}

export async function updateOrder(id: string, patch: Partial<Order>): Promise<Order | null> {
  return serialize(async () => {
    const orders = await readAll();
    const i = orders.findIndex((o) => o.id === id);
    if (i < 0) return null;
    orders[i] = { ...orders[i], ...patch };
    await writeAll(orders);
    return orders[i];
  });
}

export interface Stats {
  caTotal: number;
  caMois: number;
  panierMoyen: number;
  count: Record<OrderStatus, number>;
  enCours: number; // payée + expédiée
  faites: number; // payée + expédiée + livrée
  topProduits: { label: string; qty: number; ca: number }[];
}

export async function computeStats(preloaded?: Order[]): Promise<Stats> {
  const orders = preloaded ?? (await readAll());
  const paid = orders.filter((o) => o.status !== "en_attente" && o.status !== "annulee");
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${now.getMonth()}`;

  const count: Record<OrderStatus, number> = {
    en_attente: 0,
    payee: 0,
    expediee: 0,
    livree: 0,
    annulee: 0,
  };
  for (const o of orders) count[o.status]++;

  const caTotal = paid.reduce((s, o) => s + o.total, 0);
  const caMois = paid
    .filter((o) => {
      const d = new Date(o.createdAt);
      return `${d.getFullYear()}-${d.getMonth()}` === monthKey;
    })
    .reduce((s, o) => s + o.total, 0);

  const byProduct = new Map<string, { qty: number; ca: number }>();
  for (const o of paid) {
    for (const it of o.items) {
      const cur = byProduct.get(it.label) ?? { qty: 0, ca: 0 };
      cur.qty += it.quantity;
      cur.ca += it.unitPrice * it.quantity;
      byProduct.set(it.label, cur);
    }
  }
  const topProduits = [...byProduct.entries()]
    .map(([label, v]) => ({ label, ...v }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 8);

  return {
    caTotal: Math.round(caTotal * 100) / 100,
    caMois: Math.round(caMois * 100) / 100,
    panierMoyen: paid.length ? Math.round((caTotal / paid.length) * 100) / 100 : 0,
    count,
    enCours: count.payee + count.expediee,
    faites: count.payee + count.expediee + count.livree,
    topProduits,
  };
}
