import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { listOrders, type OrderStatus } from "@/lib/orders";
import { AdminNav } from "@/components/admin/AdminNav";
import { STATUS_BADGE, STATUS_SHORT, STATUS_ORDER } from "@/lib/order-status";
import { formatPrice, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "Toutes" },
  ...STATUS_ORDER.map((s) => ({ key: s, label: STATUS_SHORT[s] })),
];

export default async function AdminOrders({
  searchParams,
}: {
  searchParams: Promise<{ statut?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { statut = "all" } = await searchParams;
  const all = await listOrders();
  const orders = statut === "all" ? all : all.filter((o) => o.status === (statut as OrderStatus));

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-[1200px] px-5 py-8">
        <h1 className="font-display text-2xl text-chalk">Commandes</h1>

        <div className="mt-5 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = statut === f.key || (f.key === "all" && statut === "all");
            const count = f.key === "all" ? all.length : all.filter((o) => o.status === f.key).length;
            return (
              <Link
                key={f.key}
                href={f.key === "all" ? "/admin/commandes" : `/admin/commandes?statut=${f.key}`}
                className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                  active ? "bg-lime text-ink" : "border border-chalk/15 text-chalk/60 hover:text-chalk"
                }`}
              >
                {f.label} <span className="opacity-60">({count})</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-chalk/10">
          {orders.length === 0 ? (
            <p className="p-6 text-sm text-chalk/50">Aucune commande dans cette catégorie.</p>
          ) : (
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-chalk/10 text-left text-[11px] uppercase tracking-[0.12em] text-chalk/40">
                  <th className="px-4 py-3 font-normal">N°</th>
                  <th className="px-4 py-3 font-normal">Date</th>
                  <th className="px-4 py-3 font-normal">Client</th>
                  <th className="px-4 py-3 font-normal">Statut</th>
                  <th className="px-4 py-3 text-right font-normal">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-chalk/5 transition-colors last:border-0 hover:bg-chalk/[0.03]">
                    <td className="px-4 py-3">
                      <Link href={`/admin/commandes/${o.id}`} className="font-medium text-chalk hover:text-lime">
                        {o.number}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-chalk/60">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3">
                      <p className="text-chalk/90">{o.customer.name ?? "—"}</p>
                      <p className="text-xs text-chalk/40">{o.customer.city ?? ""}</p>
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
      </main>
    </>
  );
}
