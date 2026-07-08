import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getOrder, getOrderBySession, updateOrder, type Customer } from "@/lib/orders";
import { readBodyLimited } from "@/lib/http";

export const runtime = "nodejs";

/**
 * Webhook Stripe — source de vérité du paiement.
 * Stripe appelle cette route après un paiement ; on vérifie la signature
 * (STRIPE_WEBHOOK_SECRET) avant de faire confiance à l'événement, puis on
 * marque la commande payée et on enregistre les coordonnées du client.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !whSecret) {
    return NextResponse.json({ error: "Webhook non configuré." }, { status: 501 });
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Signature manquante." }, { status: 400 });

  const raw = await readBodyLimited(req, 262_144); // 256 Ko : payloads Stripe largement en-deçà
  if (raw === null) return NextResponse.json({ error: "Payload trop volumineux." }, { status: 413 });
  const stripe = new Stripe(secret);

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, whSecret);
  } catch (err) {
    console.error("Webhook signature invalide:", err);
    return NextResponse.json({ error: "Signature invalide." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;
    const order = orderId ? await getOrder(orderId) : await getOrderBySession(session.id);
    if (order && order.status === "en_attente") {
      const d = session.customer_details;
      const addr = d?.address;
      const customer: Customer = {
        name: d?.name ?? order.customer.name,
        email: d?.email ?? order.customer.email,
        phone: d?.phone ?? order.customer.phone,
        address: [addr?.line1, addr?.line2].filter(Boolean).join(", ") || order.customer.address,
        zip: addr?.postal_code ?? order.customer.zip,
        city: addr?.city ?? order.customer.city,
        country: addr?.country ?? order.customer.country,
      };
      await updateOrder(order.id, {
        status: "payee",
        paidAt: new Date().toISOString(),
        customer,
      });
    }
  }

  return NextResponse.json({ received: true });
}
