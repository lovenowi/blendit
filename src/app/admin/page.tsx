import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { computeStats, listOrders } from "@/lib/orders";
import { AdminNav } from "@/components/admin/AdminNav";
import { STATUS_BADGE, STATUS_SHORT } from "@/lib/order-status";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

function Kpi({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-chalk/10 bg-chalk/[0.03] p-5">
      <p className="text-[11px] uppercase tracking-[0.15em] text-chalk/40">{label}</p>
      <p className="mt-2 font-display text-3xl text-chalk">{value}</p>
      {sub && <p className="mt-1 text-xs text-chalk/50">{sub}</p>}
    </div>
  );
}

export default async function AdminDashboard() {
  if (!(await isAdmin())) redirect("/admin/login");

  // Une seule lecture du fichier : les stats sont calculées sur la liste déjà chargée.
  const orders = await listOrders();
  const stats = await computeStats(orders);
  const recent = orders.slice(0, 6);

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-[1200px] px-5 py-8">
        <h1 className="font-display text-2xl text-chalk">Tableau de bord</h1>

        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi label="CA total" value={formatPrice(stats.caTotal)} sub={`${stats.faites} commande(s) payée(s)`} />
          <Kpi label="CA ce mois" value={formatPrice(stats.caMois)} />
          <Kpi label="Panier moyen" value={formatPrice(stats.panierMoyen)} />
          <Kpi label="À traiter" value={String(stats.enCours)} sub="Payées + expédiées" />
        </section>

        <section className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <Kpi label="En attente" value={String(stats.count.en_attente)} />
          <Kpi label="Payées" value={String(stats.count.payee)} />
          <Kpi label="Expédiées" value={String(stats.count.expediee)} />
          <Kpi label="Livrées" value={String(stats.count.livree)} />
          <Kpi label="Annulées" value={String(stats.count.annulee)} />
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-chalk">Dernières commandes</h2>
              <Link href="/admin/commandes" className="text-xs text-lime hover:underline">
                Tout voir →
              </Link>
            </div>
            <div className="mt-3 overflow-hidden rounded-2xl border border-chalk/10">
              {recent.length === 0 ? (
                <p className="p-6 text-sm text-chalk/50">Aucune commande pour l’instant.</p>
              ) : (
                <table className="w-full text-sm">
                  <tbody>
                    {recent.map((o) => (
                      <tr key={o.id} className="border-b border-chalk/5 last:border-0">
                        <td className="px-4 py-3">
                          <Link href={`/admin/commandes/${o.id}`} className="font-medium text-chalk hover:text-lime">
                            {o.number}
                          </Link>
                          <p className="text-xs text-chalk/40">{o.customer.name ?? "—"}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2 py-0.5 text-[11px] ${STATUS_BADGE[o.status]}`}>
                            {STATUS_SHORT[o.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-chalk">{formatPrice(o.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg text-chalk">Top produits</h2>
            <div className="mt-3 rounded-2xl border border-chalk/10 p-4">
              {stats.topProduits.length === 0 ? (
                <p className="text-sm text-chalk/50">—</p>
              ) : (
                <ul className="space-y-3">
                  {stats.topProduits.map((p) => (
                    <li key={p.label} className="flex items-center justify-between gap-3 text-sm">
                      <span className="truncate text-chalk/80">{p.label}</span>
                      <span className="shrink-0 text-xs text-chalk/40">
                        ×{p.qty} · {formatPrice(p.ca)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
