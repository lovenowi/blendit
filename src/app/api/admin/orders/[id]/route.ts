import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { updateOrder, type Order, type OrderStatus } from "@/lib/orders";
import { readJson, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

const STATUSES: OrderStatus[] = ["en_attente", "payee", "expediee", "livree", "annulee"];

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  const { id } = await ctx.params;
  const parsed = await readJson<{ status?: OrderStatus; trackingCarrier?: string; trackingNumber?: string }>(
    req,
    2_048
  );
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  }
  const body = parsed.data;

  const patch: Partial<Order> = {};
  if (body.status) {
    if (!STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
    }
    patch.status = body.status;
    if (body.status === "expediee") patch.shippedAt = new Date().toISOString();
  }
  if (typeof body.trackingCarrier === "string") patch.trackingCarrier = body.trackingCarrier.slice(0, 60);
  if (typeof body.trackingNumber === "string") patch.trackingNumber = body.trackingNumber.slice(0, 60);

  const updated = await updateOrder(id, patch);
  if (!updated) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
  return NextResponse.json({ ok: true, order: updated });
}
