import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getOrder } from "@/lib/orders";
import { AdminNav } from "@/components/admin/AdminNav";
import { OrderActions } from "@/components/admin/OrderActions";
import { STATUS_BADGE, STATUS_LABEL } from "@/lib/order-status";
import { formatPrice, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function Row({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4 py-1.5 text-sm">
      <span className="text-chalk/40">{label}</span>
      <span className="text-right text-chalk/90">{value}</span>
    </div>
  );
}

export default async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  const c = order.customer;

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-[1100px] px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/admin/commandes" className="text-xs text-chalk/40 hover:text-chalk">
              ← Commandes
            </Link>
            <h1 className="mt-1 flex items-center gap-3 font-display text-2xl text-chalk">
              {order.number}
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] ${STATUS_BADGE[order.status]}`}>
                {STATUS_LABEL[order.status]}
              </span>
            </h1>
            <p className="mt-1 text-xs text-chalk/40">Passée le {formatDate(order.createdAt)}</p>
          </div>
          <Link
            href={`/admin/commandes/${order.id}/bordereau`}
            className="rounded-full border border-chalk/20 px-4 py-2 text-xs text-chalk transition-colors hover:border-lime hover:text-lime"
          >
            Bordereau d’envoi
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-chalk/10 p-5">
              <h2 className="font-display text-lg text-chalk">Articles</h2>
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {order.items.map((it, i) => (
                    <tr key={i} className="border-b border-chalk/5 last:border-0">
                      <td className="py-2.5 pr-3 text-chalk/90">{it.label}</td>
                      <td className="py-2.5 px-3 text-center text-chalk/50">×{it.quantity}</td>
                      <td className="py-2.5 pl-3 text-right text-chalk/90">
                        {formatPrice(it.unitPrice * it.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4 space-y-1 border-t border-chalk/10 pt-4">
                <Row label="Sous-total" value={formatPrice(order.subtotal)} />
                {order.discount > 0 && (
                  <Row
                    label={`Remise${order.promo ? ` (${order.promo})` : ""}`}
                    value={`− ${formatPrice(order.discount)}`}
                  />
                )}
                <Row
                  label={`Livraison (${order.delivery === "relais" ? "point relais" : "domicile"})`}
                  value={order.shipping === 0 ? "Offerte" : formatPrice(order.shipping)}
                />
                <div className="flex justify-between gap-4 pt-2 text-base font-medium text-chalk">
                  <span>Total</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-chalk/10 p-5">
              <h2 className="font-display text-lg text-chalk">Client & livraison</h2>
              <div className="mt-3">
                <Row label="Nom" value={c.name} />
                <Row label="Email" value={c.email} />
                <Row label="Téléphone" value={c.phone} />
                <Row label="Adresse" value={c.address} />
                <Row label="Code postal" value={c.zip} />
                <Row label="Ville" value={c.city} />
                <Row label="Pays" value={c.country} />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <OrderActions
              id={order.id}
              status={order.status}
              trackingCarrier={order.trackingCarrier}
              trackingNumber={order.trackingNumber}
            />
            <section className="rounded-2xl border border-chalk/10 p-5 text-sm">
              <h2 className="font-display text-lg text-chalk">Journal</h2>
              <div className="mt-3">
                <Row label="Créée" value={formatDate(order.createdAt)} />
                <Row label="Payée" value={order.paidAt ? formatDate(order.paidAt) : undefined} />
                <Row label="Expédiée" value={order.shippedAt ? formatDate(order.shippedAt) : undefined} />
                <Row label="Paiement" value={order.stripeSessionId ? "Stripe" : "Démo / manuel"} />
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
