import { NextResponse } from "next/server";
import Stripe from "stripe";
import { validateCart, promoRate, shippingCost } from "@/lib/server-pricing";
import { createOrder, updateOrder, type Customer } from "@/lib/orders";
import { rateLimit } from "@/lib/rate-limit";
import { readJson, clientIp, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

interface Body {
  items?: { key: string; quantity: number }[];
  delivery?: "relais" | "domicile";
  promo?: string | null;
  customer?: Customer;
}

const eur = (v: number) => Math.round(v * 100); // en centimes

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }

  // Anti-flood : 30 tentatives de paiement / min par IP.
  const limited = rateLimit(`checkout:${clientIp(req)}`, 30, 60_000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Trop de requêtes. Réessaie dans un instant." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } }
    );
  }

  const parsed = await readJson<Body>(req, 8_192);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const body = parsed.data;

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0 || items.length > 100) {
    return NextResponse.json({ error: "Panier vide ou invalide." }, { status: 400 });
  }
  const delivery: "relais" | "domicile" = body.delivery === "domicile" ? "domicile" : "relais";

  // ── Recalcul autoritaire côté serveur (jamais le prix du client) ──
  const cart = validateCart(items);
  if (!cart.ok) {
    return NextResponse.json({ error: "Un article du panier n'est plus valide." }, { status: 422 });
  }

  const rate = promoRate(body.promo);
  const discount = Math.round(cart.subtotal * rate * 100) / 100;
  const subtotalAfterPromo = cart.subtotal - discount;
  const shipping = shippingCost(subtotalAfterPromo, delivery);
  const total = Math.round((subtotalAfterPromo + shipping) * 100) / 100;
  const count = cart.lines.reduce((s, l) => s + l.quantity, 0);
  const orderNumber = `BL-${100000 + Math.floor(Math.random() * 900000)}`;

  const orderItems = cart.lines.map((l) => ({
    key: l.key,
    label: l.label,
    quantity: l.quantity,
    unitPrice: l.unitPrice,
  }));

  const customer: Customer = sanitizeCustomer(body.customer);
  const origin = req.headers.get("origin") ?? new URL(req.url).origin;
  const secret = process.env.STRIPE_SECRET_KEY;

  // ── Repli démo (pas de clé Stripe) : commande créée et marquée payée ──
  if (!secret) {
    const order = await createOrder({
      number: orderNumber,
      status: "payee",
      paidAt: new Date().toISOString(),
      items: orderItems,
      subtotal: cart.subtotal,
      discount,
      shipping,
      total,
      promo: body.promo ?? null,
      delivery,
      customer,
    });
    return NextResponse.json({ demo: true, total, orderNumber: order.number, count });
  }

  // ── Vrai paiement Stripe ──
  try {
    const stripe = new Stripe(secret);

    // Commande en attente de paiement, finalisée par le webhook.
    const order = await createOrder({
      number: orderNumber,
      status: "en_attente",
      items: orderItems,
      subtotal: cart.subtotal,
      discount,
      shipping,
      total,
      promo: body.promo ?? null,
      delivery,
      customer,
    });

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = cart.lines.map((l) => ({
      quantity: l.quantity,
      price_data: {
        currency: "eur",
        unit_amount: eur(l.unitPrice),
        product_data: { name: l.label },
      },
    }));
    if (shipping > 0) {
      line_items.push({
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: eur(shipping),
          product_data: { name: delivery === "domicile" ? "Livraison à domicile" : "Livraison point relais" },
        },
      });
    }

    const discounts: Stripe.Checkout.SessionCreateParams.Discount[] = [];
    if (discount > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: eur(discount),
        currency: "eur",
        duration: "once",
        name: `Code ${String(body.promo).toUpperCase()}`,
      });
      discounts.push({ coupon: coupon.id });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      discounts,
      currency: "eur",
      billing_address_collection: "auto",
      shipping_address_collection: { allowed_countries: ["FR", "BE", "LU"] },
      phone_number_collection: { enabled: true },
      customer_email: customer.email || undefined,
      success_url: `${origin}/confirmation?paid=1&n=${orderNumber}&t=${total}&c=${count}`,
      cancel_url: `${origin}/paiement`,
      metadata: { orderId: order.id, orderNumber, delivery, promo: body.promo ?? "" },
    });

    await updateOrder(order.id, { stripeSessionId: session.id });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Le paiement est momentanément indisponible." }, { status: 502 });
  }
}

function sanitizeCustomer(c?: Customer): Customer {
  if (!c || typeof c !== "object") return {};
  const clip = (v: unknown) => (typeof v === "string" ? v.slice(0, 120) : undefined);
  return {
    name: clip(c.name),
    email: clip(c.email),
    phone: clip(c.phone),
    address: clip(c.address),
    zip: clip(c.zip),
    city: clip(c.city),
    country: clip(c.country),
  };
}
