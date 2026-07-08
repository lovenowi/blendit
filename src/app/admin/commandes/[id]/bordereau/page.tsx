import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getOrder } from "@/lib/orders";
import { PrintButton } from "@/components/admin/PrintButton";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const SENDER = {
  name: "BLENDIT",
  line: "Service expéditions",
  contact: "bonjour@blendit.fr",
};

export default async function Bordereau({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  const c = order.customer;
  const totalQty = order.items.reduce((s, it) => s + it.quantity, 0);

  return (
    <main className="min-h-screen bg-neutral-200 py-8 text-neutral-900 print:bg-white print:py-0">
      <div className="mx-auto max-w-[820px] px-5 print:px-0">
        <div className="mb-4 flex items-center justify-between print:hidden">
          <Link href={`/admin/commandes/${order.id}`} className="text-xs text-neutral-600 hover:text-neutral-900">
            ← Retour à la commande
          </Link>
          <PrintButton />
        </div>

        <article className="rounded-lg bg-white p-8 shadow-sm print:rounded-none print:p-6 print:shadow-none">
          <header className="flex items-start justify-between border-b-2 border-neutral-900 pb-4">
            <div>
              <p className="text-2xl font-black tracking-tight">
                BLEND<span className="text-lime-600">IT</span>
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-neutral-500">
                Bordereau d’envoi
              </p>
            </div>
            <div className="text-right text-sm">
              <p className="font-bold">{order.number}</p>
              <p className="text-neutral-500">{formatDate(order.createdAt)}</p>
            </div>
          </header>

          <div className="mt-6 grid grid-cols-2 gap-6">
            <section>
              <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Expéditeur</p>
              <div className="mt-2 text-sm leading-relaxed">
                <p className="font-semibold">{SENDER.name}</p>
                <p>{SENDER.line}</p>
                <p className="text-neutral-500">{SENDER.contact}</p>
              </div>
            </section>
            <section className="rounded-md border-2 border-neutral-900 p-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Destinataire</p>
              <div className="mt-2 text-sm leading-relaxed">
                <p className="text-base font-bold">{c.name ?? "—"}</p>
                {c.address && <p>{c.address}</p>}
                <p>
                  {[c.zip, c.city].filter(Boolean).join(" ")}
                  {c.country ? ` · ${c.country}` : ""}
                </p>
                {c.phone && <p className="mt-1 text-neutral-500">Tél. {c.phone}</p>}
              </div>
            </section>
          </div>

          <section className="mt-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Mode d’envoi
            </p>
            <div className="mt-2 flex flex-wrap gap-x-8 gap-y-1 text-sm">
              <p>
                <span className="text-neutral-500">Livraison : </span>
                <span className="font-semibold">
                  {order.delivery === "relais" ? "Point relais" : "Domicile"}
                </span>
              </p>
              <p>
                <span className="text-neutral-500">Transporteur : </span>
                <span className="font-semibold">{order.trackingCarrier || "—"}</span>
              </p>
              <p>
                <span className="text-neutral-500">Suivi : </span>
                <span className="font-semibold">{order.trackingNumber || "—"}</span>
              </p>
            </div>
          </section>

          <section className="mt-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Contenu du colis
            </p>
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-300 text-left text-neutral-500">
                  <th className="py-2 font-medium">Article</th>
                  <th className="py-2 text-right font-medium">Qté</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((it, i) => (
                  <tr key={i} className="border-b border-neutral-200">
                    <td className="py-2">{it.label}</td>
                    <td className="py-2 text-right">×{it.quantity}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="pt-2 font-semibold">Total articles</td>
                  <td className="pt-2 text-right font-semibold">{totalQty}</td>
                </tr>
              </tfoot>
            </table>
          </section>

          <footer className="mt-8 flex items-end justify-between border-t border-neutral-300 pt-4">
            <p className="max-w-[60%] text-[11px] leading-relaxed text-neutral-400">
              Produits issus de chanvre — taux de THC conforme à la réglementation en vigueur.
              Ne pas laisser à la portée des enfants.
            </p>
            <div className="text-right">
              <div className="ml-auto flex h-16 w-16 items-center justify-center rounded-md border-2 border-dashed border-neutral-300 text-[9px] text-neutral-400">
                Étiquette
              </div>
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
